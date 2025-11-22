import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { userService } from '@/lib/api'
import { User, UserFormData } from '@/types/user'
import { useActivityLogStore } from '@/store/activityLogStore'

export const useUsers = () => {
  return useQuery({
    queryKey: ['users'],
    queryFn: userService.getAll,
  })
}

export const useUser = (id: number) => {
  return useQuery({
    queryKey: ['user', id],
    queryFn: () => userService.getById(id),
    enabled: !!id,
  })
}

export const useCreateUser = () => {
  const queryClient = useQueryClient()
  const addLog = useActivityLogStore((state) => state.addLog)

  return useMutation({
    mutationFn: (data: UserFormData) => userService.create(data),
    onMutate: async (newUser) => {
      await queryClient.cancelQueries({ queryKey: ['users'] })
      const previousUsers = queryClient.getQueryData<User[]>(['users'])
        
      const optimisticUser: User = {
        id: Date.now(),
        name: newUser.name,
        email: newUser.email,
        phone: newUser.phone,
        company: { name: newUser.company },
      }

      queryClient.setQueryData<User[]>(['users'], (old = []) => [
        optimisticUser,
        ...old,
      ])

      return { previousUsers }
    },
    onSuccess: (data) => {
      addLog('added', data.name)
      queryClient.invalidateQueries({ queryKey: ['users'] })
    },
    onError: (err, newUser, context) => {
      if (context?.previousUsers) {
        queryClient.setQueryData(['users'], context.previousUsers)
      }
    },
  })
}

export const useUpdateUser = () => {
  const queryClient = useQueryClient()
  const addLog = useActivityLogStore((state) => state.addLog)

  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: UserFormData }) =>
      userService.update(id, data),
    onMutate: async ({ id, data }) => {
      await queryClient.cancelQueries({ queryKey: ['users'] })
      const previousUsers = queryClient.getQueryData<User[]>(['users'])

      queryClient.setQueryData<User[]>(['users'], (old = []) =>
        old.map((user) =>
          user.id === id
            ? {
                ...user,
                name: data.name,
                email: data.email,
                phone: data.phone,
                company: { name: data.company },
              }
            : user
        )
      )

      return { previousUsers }
    },
    onSuccess: (data) => {
      addLog('edited', data.name)
      queryClient.invalidateQueries({ queryKey: ['users'] })
      queryClient.invalidateQueries({ queryKey: ['user', data.id] })
    },
    onError: (err, variables, context) => {
      if (context?.previousUsers) {
        queryClient.setQueryData(['users'], context.previousUsers)
      }
    },
  })
}

export const useDeleteUser = () => {
  const queryClient = useQueryClient()
  const addLog = useActivityLogStore((state) => state.addLog)

  return useMutation({
    mutationFn: (id: number) => userService.delete(id),
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: ['users'] })
      const previousUsers = queryClient.getQueryData<User[]>(['users'])
      const userToDelete = previousUsers?.find((u) => u.id === id)

      queryClient.setQueryData<User[]>(['users'], (old = []) =>
        old.filter((user) => user.id !== id)
      )

      return { previousUsers, userToDelete }
    },
    onSuccess: (data, id, context) => {
      if (context?.userToDelete) {
        addLog('deleted', context.userToDelete.name)
      }
      queryClient.invalidateQueries({ queryKey: ['users'] })
    },
    onError: (err, id, context) => {
      if (context?.previousUsers) {
        queryClient.setQueryData(['users'], context.previousUsers)
      }
    },
  })
}

