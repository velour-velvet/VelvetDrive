export type FileItem = {
  id: string
  name: string
  type: "file"
  fileType: "pdf" | "doc" | "image" | "video" | "spreadsheet" | "presentation" | "code" | "other"
  size: string
  modified: string
  url: string
}

export type FolderItem = {
  id: string
  name: string
  type: "folder"
  modified: string
  children: (FileItem | FolderItem)[]
}

export type DriveItem = FileItem | FolderItem

export const mockDriveData: DriveItem[] = [
  {
    id: "1",
    name: "Work Projects",
    type: "folder",
    modified: "Jan 10, 2026",
    children: [
      {
        id: "1-1",
        name: "Q1 Reports",
        type: "folder",
        modified: "Jan 8, 2026",
        children: [
          {
            id: "1-1-1",
            name: "Financial Summary Q1.pdf",
            type: "file",
            fileType: "pdf",
            size: "2.4 MB",
            modified: "Jan 5, 2026",
            url: "#",
          },
          {
            id: "1-1-2",
            name: "Sales Report.xlsx",
            type: "file",
            fileType: "spreadsheet",
            size: "1.1 MB",
            modified: "Jan 7, 2026",
            url: "#",
          },
        ],
      },
      {
        id: "1-2",
        name: "Project Roadmap.pptx",
        type: "file",
        fileType: "presentation",
        size: "5.6 MB",
        modified: "Jan 9, 2026",
        url: "#",
      },
      {
        id: "1-3",
        name: "Meeting Notes.docx",
        type: "file",
        fileType: "doc",
        size: "245 KB",
        modified: "Jan 10, 2026",
        url: "#",
      },
    ],
  },
  {
    id: "2",
    name: "Personal",
    type: "folder",
    modified: "Jan 12, 2026",
    children: [
      {
        id: "2-1",
        name: "Photos",
        type: "folder",
        modified: "Jan 11, 2026",
        children: [
          {
            id: "2-1-1",
            name: "vacation-2025.jpg",
            type: "file",
            fileType: "image",
            size: "4.2 MB",
            modified: "Dec 28, 2025",
            url: "#",
          },
          {
            id: "2-1-2",
            name: "family-photo.png",
            type: "file",
            fileType: "image",
            size: "3.8 MB",
            modified: "Jan 2, 2026",
            url: "#",
          },
        ],
      },
      {
        id: "2-2",
        name: "Resume_2026.pdf",
        type: "file",
        fileType: "pdf",
        size: "890 KB",
        modified: "Jan 12, 2026",
        url: "#",
      },
    ],
  },
  {
    id: "3",
    name: "Development",
    type: "folder",
    modified: "Jan 13, 2026",
    children: [
      {
        id: "3-1",
        name: "app.tsx",
        type: "file",
        fileType: "code",
        size: "12 KB",
        modified: "Jan 13, 2026",
        url: "#",
      },
      {
        id: "3-2",
        name: "README.md",
        type: "file",
        fileType: "code",
        size: "4 KB",
        modified: "Jan 11, 2026",
        url: "#",
      },
    ],
  },
  {
    id: "4",
    name: "Budget_2026.xlsx",
    type: "file",
    fileType: "spreadsheet",
    size: "1.5 MB",
    modified: "Jan 6, 2026",
    url: "#",
  },
  {
    id: "5",
    name: "Company Presentation.pptx",
    type: "file",
    fileType: "presentation",
    size: "8.2 MB",
    modified: "Jan 4, 2026",
    url: "#",
  },
  {
    id: "6",
    name: "Product Demo.mp4",
    type: "file",
    fileType: "video",
    size: "45.6 MB",
    modified: "Jan 3, 2026",
    url: "#",
  },
]
