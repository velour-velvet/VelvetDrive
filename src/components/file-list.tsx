"use client"

import type { DriveItem, FolderItem } from "~/lib/mock-data"
import { FileIcon } from "./file-icon"
import { MoreHorizontal, ChevronRight, Folder } from "lucide-react"
import { Button } from "~/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "~/components/ui/dropdown-menu"

type FileListProps = {
  items: DriveItem[]
  currentPath: FolderItem[]
  onFolderOpen: (folder: FolderItem) => void
  onNavigate: (index: number) => void
}

export function FileList({ items, currentPath, onFolderOpen, onNavigate }: FileListProps) {
  return (
    <div className="flex-1 overflow-auto">
      <div className="px-6 py-4 border-b border-border flex items-center gap-2 text-sm bg-card/50">
        <Folder className="h-4 w-4 text-muted-foreground" />
        <button
          onClick={() => onNavigate(-1)}
          className={`font-medium transition-colors ${
            currentPath.length === 0 ? "text-foreground" : "text-muted-foreground hover:text-foreground"
          }`}
        >
          My Drive
        </button>
        {currentPath.map((folder, index) => (
          <div key={folder.id} className="flex items-center gap-2">
            <ChevronRight className="h-4 w-4 text-muted-foreground" />
            <button
              onClick={() => onNavigate(index)}
              className={`font-medium transition-colors ${
                index === currentPath.length - 1 ? "text-foreground" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {folder.name}
            </button>
          </div>
        ))}
      </div>

      {/* File list header */}
      <div className="px-6 py-3 grid grid-cols-12 gap-4 text-sm text-muted-foreground border-b border-border">
        <div className="col-span-6">Name</div>
        <div className="col-span-2 hidden md:block">Modified</div>
        <div className="col-span-2 hidden md:block">Size</div>
        <div className="col-span-2"></div>
      </div>

      {/* File list items */}
      <div className="divide-y divide-border">
        {items.length === 0 ? (
          <div className="px-6 py-12 text-center text-muted-foreground">This folder is empty</div>
        ) : (
          items.map((item) => (
            <div
              key={item.id}
              className="px-6 py-3 grid grid-cols-12 gap-4 items-center hover:bg-accent/50 transition-colors group"
            >
              <div className="col-span-6 flex items-center gap-3">
                <FileIcon type={item.type} fileType={item.type === "file" ? item.fileType : undefined} />
                {item.type === "folder" ? (
                  <button
                    onClick={() => onFolderOpen(item)}
                    className="text-foreground hover:text-primary transition-colors text-left truncate"
                  >
                    {item.name}
                  </button>
                ) : (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-foreground hover:text-primary transition-colors truncate"
                  >
                    {item.name}
                  </a>
                )}
              </div>
              <div className="col-span-2 text-sm text-muted-foreground hidden md:block">{item.modified}</div>
              <div className="col-span-2 text-sm text-muted-foreground hidden md:block">
                {item.type === "file" ? item.size : "—"}
              </div>
              <div className="col-span-2 flex justify-end">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <MoreHorizontal className="h-4 w-4" />
                      <span className="sr-only">More options</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>Download</DropdownMenuItem>
                    <DropdownMenuItem>Rename</DropdownMenuItem>
                    <DropdownMenuItem>Share</DropdownMenuItem>
                    <DropdownMenuItem className="text-destructive">Delete</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
