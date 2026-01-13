"use client"

import { useState, useMemo } from "react"
import { mockDriveData, type DriveItem, type FolderItem } from "~/lib/mock-data"
import { Header } from "~/components/header"
import { FileList } from "~/components/file-list"
import { UploadModal } from "~/components/upload-modal"

export default function DrivePage() {
  const [currentPath, setCurrentPath] = useState<FolderItem[]>([])
  const [uploadModalOpen, setUploadModalOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")

  // Get current folder contents
  const currentItems = useMemo(() => {
    let items: DriveItem[] = mockDriveData
    for (const folder of currentPath) {
      const found = items.find((item) => item.type === "folder" && item.id === folder.id) as FolderItem | undefined
      if (found) {
        items = found.children
      }
    }

    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      const filterItems = (items: DriveItem[]): DriveItem[] => {
        return items.filter((item) => {
          if (item.name.toLowerCase().includes(query)) return true
          if (item.type === "folder") {
            return filterItems(item.children).length > 0
          }
          return false
        })
      }
      return filterItems(items)
    }

    return items
  }, [currentPath, searchQuery])

  const handleFolderOpen = (folder: FolderItem) => {
    setCurrentPath((prev) => [...prev, folder])
  }

  const handleNavigate = (index: number) => {
    if (index === -1) {
      setCurrentPath([])
    } else {
      setCurrentPath((prev) => prev.slice(0, index + 1))
    }
  }

  return (
    <div className="flex flex-col h-screen bg-background">
      <Header
        onUploadClick={() => setUploadModalOpen(true)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      <FileList
        items={currentItems}
        currentPath={currentPath}
        onFolderOpen={handleFolderOpen}
        onNavigate={handleNavigate}
      />

      <UploadModal open={uploadModalOpen} onOpenChange={setUploadModalOpen} />
    </div>
  )
}
