// Web-optimises one company video (macOS, no ffmpeg needed). Originals are only READ.
// Usage: swiftc -O scripts/optimize-video.swift -o /tmp/optimize-video
//        /tmp/optimize-video <in.mp4> <out.mp4> <poster.png> <startSec> <endSec> <outWidth> <outHeight> <kbps> <posterSec>
// Audio is dropped (site videos are muted, click-to-play). Poster PNG is converted to WebP with sharp afterwards.
import AVFoundation
import AppKit

let a = CommandLine.arguments
guard a.count == 10 else { print("bad args"); exit(2) }
let inURL = URL(fileURLWithPath: a[1]), outURL = URL(fileURLWithPath: a[2]), posterURL = URL(fileURLWithPath: a[3])
let start = Double(a[4])!, end = Double(a[5])!
let dispW = Int(a[6])!, dispH = Int(a[7])!, kbps = Int(a[8])!, posterSec = Double(a[9])!

let asset = AVURLAsset(url: inURL)
let track = asset.tracks(withMediaType: .video)[0]
// outWidth/outHeight are the DISPLAY size; the encoded size is swapped for 90°-rotated tracks.
let rotated = abs(track.preferredTransform.b) == 1
let outW = rotated ? dispH : dispW, outH = rotated ? dispW : dispH
let end2 = min(end, CMTimeGetSeconds(asset.duration))

// Poster frame (display orientation)
let gen = AVAssetImageGenerator(asset: asset)
gen.appliesPreferredTrackTransform = true
gen.requestedTimeToleranceBefore = .zero; gen.requestedTimeToleranceAfter = .zero
let cg = try gen.copyCGImage(at: CMTime(seconds: posterSec, preferredTimescale: 600), actualTime: nil)
try NSBitmapImageRep(cgImage: cg).representation(using: .png, properties: [:])!.write(to: posterURL)

try? FileManager.default.removeItem(at: outURL)
let reader = try AVAssetReader(asset: asset)
reader.timeRange = CMTimeRange(start: CMTime(seconds: start, preferredTimescale: 600),
                               end: CMTime(seconds: end2, preferredTimescale: 600))
let rout = AVAssetReaderTrackOutput(track: track, outputSettings: [kCVPixelBufferPixelFormatTypeKey as String: kCVPixelFormatType_420YpCbCr8BiPlanarVideoRange])
reader.add(rout)

let writer = try AVAssetWriter(outputURL: outURL, fileType: .mp4)
let win = AVAssetWriterInput(mediaType: .video, outputSettings: [
  AVVideoCodecKey: AVVideoCodecType.h264,
  AVVideoWidthKey: outW, AVVideoHeightKey: outH,
  AVVideoScalingModeKey: AVVideoScalingModeResizeAspectFill,
  AVVideoCompressionPropertiesKey: [
    AVVideoAverageBitRateKey: kbps * 1000,
    AVVideoProfileLevelKey: AVVideoProfileLevelH264HighAutoLevel,
    AVVideoMaxKeyFrameIntervalKey: 60,
  ],
])
win.transform = track.preferredTransform
win.expectsMediaDataInRealTime = false
writer.add(win)
writer.shouldOptimizeForNetworkUse = true
reader.startReading(); writer.startWriting()
writer.startSession(atSourceTime: .zero)
let q = DispatchQueue(label: "w"); let done = DispatchSemaphore(value: 0)
let offset = CMTime(seconds: start, preferredTimescale: 600)
win.requestMediaDataWhenReady(on: q) {
  while win.isReadyForMoreMediaData {
    if let sb = rout.copyNextSampleBuffer() {
      var timing = CMSampleTimingInfo()
      CMSampleBufferGetSampleTimingInfo(sb, at: 0, timingInfoOut: &timing)
      timing.presentationTimeStamp = CMTimeSubtract(timing.presentationTimeStamp, offset)
      if timing.decodeTimeStamp.isValid { timing.decodeTimeStamp = CMTimeSubtract(timing.decodeTimeStamp, offset) }
      var out: CMSampleBuffer?
      CMSampleBufferCreateCopyWithNewTiming(allocator: nil, sampleBuffer: sb, sampleTimingEntryCount: 1, sampleTimingArray: &timing, sampleBufferOut: &out)
      win.append(out ?? sb)
    } else { win.markAsFinished(); writer.finishWriting { done.signal() }; return }
  }
}
done.wait()
print("status:", writer.status.rawValue, writer.error?.localizedDescription ?? "ok")
