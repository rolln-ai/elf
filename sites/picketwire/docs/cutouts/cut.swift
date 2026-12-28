import Vision; import CoreImage; import Foundation
// usage: cut <outDir> <image>...  writes <name>-all.png and one PNG per separate subject
let a=CommandLine.arguments; let out=URL(fileURLWithPath:a[1]); let ctx=CIContext()
for f in a.dropFirst(2){ let u=URL(fileURLWithPath:f); let n=u.deletingPathExtension().lastPathComponent
 let h=VNImageRequestHandler(url:u); let r=VNGenerateForegroundInstanceMaskRequest()
 do{ try h.perform([r]); guard let o=r.results?.first else{print(n,"none");continue}
  func w(_ s:IndexSet,_ t:String)throws{let b=try o.generateMaskedImage(ofInstances:s,from:h,croppedToInstancesExtent:true);let i=CIImage(cvPixelBuffer:b)
   try ctx.writePNGRepresentation(of:i,to:out.appendingPathComponent("\(n)-\(t).png"),format:.RGBA8,colorSpace:CGColorSpace(name:CGColorSpace.sRGB)!)}
  try w(o.allInstances,"all"); if o.allInstances.count>1{for k in o.allInstances{try w(IndexSet(integer:k),"\(k)")}}
  print(n,o.allInstances.count)}catch{print(n,"error",error)} }
