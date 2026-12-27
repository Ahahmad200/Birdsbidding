import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useActor } from "../lib/backend";
import type {
  RegisterUserInput,
  Role,
  UserId,
  UserProfileView,
} from "../types";

export function useAuth() {
  const { loginStatus, login, clear } = useInternetIdentity();
  const { actor, isFetching: actorLoading } = useActor();
  const qc = useQueryClient();

  const isAuthenticated = loginStatus === "success";

  const profileQuery = useQuery<UserProfileView | null>({
    queryKey: ["myProfile"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getMyProfile();
    },
    enabled: !!actor && !actorLoading && isAuthenticated,
    staleTime: 60_000,
  });

  const registerMutation = useMutation({
    mutationFn: async (input: RegisterUserInput) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.registerUser(input);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["myProfile"] });
    },
  });

  const updateProfileMutation = useMutation({
    mutationFn: async (input: {
      name: string;
      email: string;
      farmLocation: string;
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateMyProfile(input);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["myProfile"] });
    },
  });

  const adminUpdateRoleMutation = useMutation({
    mutationFn: async ({
      targetId,
      newRole,
    }: { targetId: UserId; newRole: Role }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.adminUpdateUserRole(targetId, newRole);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["users"] });
    },
  });

  const logout = () => {
    clear();
    qc.clear();
  };

  return {
    isAuthenticated,
    loginStatus,
    login,
    logout,
    profile: profileQuery.data ?? null,
    profileLoading: profileQuery.isLoading || actorLoading,
    isRegistered: !!profileQuery.data,
    role: profileQuery.data?.role ?? null,
    registerMutation,
    updateProfileMutation,
    adminUpdateRoleMutation,
  };
}
