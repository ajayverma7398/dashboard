'use client'

import { useState, useEffect, useCallback } from 'react'
import UserTable from '@/components/UserTable'
import UserDialog from '@/components/UserDialog'
import DeleteDialog from '@/components/DeleteDialog'
import ActivityLog from '@/components/ActivityLog'
import { User } from '@/types/user'
import { useNavbar } from '@/contexts/NavbarContext'

export default function Home() {
  const [addDialogOpen, setAddDialogOpen] = useState(false)
  const [editDialogOpen, setEditDialogOpen] = useState(false)
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [selectedUser, setSelectedUser] = useState<User | null>(null)
  const { setOnAddUser } = useNavbar()

  const handleAddUser = useCallback(() => {
    setSelectedUser(null)
    setAddDialogOpen(true)
  }, [])

  useEffect(() => {
    setOnAddUser(handleAddUser)
  }, [setOnAddUser, handleAddUser])

  const handleEditUser = (user: User) => {
    setSelectedUser(user)
    setEditDialogOpen(true)
  }

  const handleDeleteUser = (user: User) => {
    setSelectedUser(user)
    setDeleteDialogOpen(true)
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="w-full mb-6">
        <UserTable onEdit={handleEditUser} onDelete={handleDeleteUser} />
      </div>
      <div className="w-full">
        <ActivityLog />
      </div>
      <UserDialog
        open={addDialogOpen}
        onOpenChange={setAddDialogOpen}
        user={null}
      />
      <UserDialog
        open={editDialogOpen}
        onOpenChange={setEditDialogOpen}
        user={selectedUser}
      />
      <DeleteDialog
        open={deleteDialogOpen}
        onOpenChange={setDeleteDialogOpen}
        user={selectedUser}
      />
    </div>
  )
}
