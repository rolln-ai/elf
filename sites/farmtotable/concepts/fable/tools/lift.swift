import Foundation
import Vision
import CoreImage
import AppKit

// usage: lift <in.jpg> <out-mask.png> [instances: all | comma list]
let args = CommandLine.arguments
let inURL = URL(fileURLWithPath: args[1])
let outURL = URL(fileURLWithPath: args[2])
let pick = args.count > 3 ? args[3] : "all"
guard let ci = CIImage(contentsOf: inURL, options: [.applyOrientationProperty: true]) else { fatalError("no image") }
let handler = VNImageRequestHandler(ciImage: ci, options: [:])
let req = VNGenerateForegroundInstanceMaskRequest()
try handler.perform([req])
guard let obs = req.results?.first else { print("no subject"); exit(2) }
print("instances:", obs.allInstances.map { $0 })
var set = obs.allInstances
if pick != "all" { set = IndexSet(pick.split(separator: ",").compactMap { Int($0) }) }
let mask = try obs.generateScaledMaskForImage(forInstances: set, from: handler)
let m = CIImage(cvPixelBuffer: mask)
let ctx = CIContext()
let cs = CGColorSpace(name: CGColorSpace.linearGray)!
try ctx.writePNGRepresentation(of: m, to: outURL, format: .L8, colorSpace: cs)
print("wrote", outURL.path, m.extent)
