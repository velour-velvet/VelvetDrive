import { FileText, FileImage, FileVideo, FileSpreadsheet, Presentation, FileCode, File, Folder } from "lucide-react"

type FileIconProps = {
  type: "folder" | "file"
  fileType?: "pdf" | "doc" | "image" | "video" | "spreadsheet" | "presentation" | "code" | "other"
  className?: string
}

export function FileIcon({ type, fileType, className = "h-5 w-5" }: FileIconProps) {
  if (type === "folder") {
    return <Folder className={`${className} text-primary`} />
  }

  switch (fileType) {
    case "pdf":
    case "doc":
      return <FileText className={`${className} text-blue-400`} />
    case "image":
      return <FileImage className={`${className} text-green-400`} />
    case "video":
      return <FileVideo className={`${className} text-red-400`} />
    case "spreadsheet":
      return <FileSpreadsheet className={`${className} text-emerald-400`} />
    case "presentation":
      return <Presentation className={`${className} text-orange-400`} />
    case "code":
      return <FileCode className={`${className} text-cyan-400`} />
    default:
      return <File className={`${className} text-muted-foreground`} />
  }
}
