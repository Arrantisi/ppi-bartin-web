"use client";

import {
  getAllEvents,
  getEventBySlug,
  getEventParticipants,
} from "@/server/data/events";
import type { TgetEventBySlug } from "@/server/data/events";
import { cancelParticipant, joinEvent } from "@/server/actions/acara";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

export const useEvents = () => {
  return useQuery({
    queryKey: ["events"],
    queryFn: () => getAllEvents(),
  });
};

// Aliases — share same query key so React Query deduplicates fetches
export const useEventsHome = useEvents;
export const useEventsPage = useEvents;

export const useEventBySlug = ({
  slug,
  initialData,
}: {
  slug: string;
  initialData?: TgetEventBySlug;
}) => {
  return useQuery({
    queryKey: ["events_by_slug", slug],
    queryFn: () => getEventBySlug(slug),
    enabled: !!slug && slug !== "undefined",
    initialData,
  });
};

export const useEventParticipants = ({ eventId }: { eventId: string }) => {
  return useQuery({
    queryKey: ["participants", eventId],
    queryFn: () => getEventParticipants(eventId),
    enabled: !!eventId && eventId !== "undefined",
  });
};

export const useJoinEventMutation = (slug?: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (eventId: string) => joinEvent(eventId),
    onSuccess: (response, eventId) => {
      if (!response.success) {
        toast.error("Pendaftaran gagal", { description: response.error });
        return;
      }

      toast.success("Berhasil mendaftar", {
        description: response.message ?? "Kamu sudah terdaftar pada acara ini.",
      });

      queryClient.invalidateQueries({ queryKey: ["events"] });
      queryClient.invalidateQueries({
        queryKey: slug ? ["events_by_slug", slug] : ["events_by_slug"],
      });
      queryClient.invalidateQueries({ queryKey: ["participants", eventId] });
    },
    onError: () => {
      toast.error("Terjadi kesalahan saat mendaftar acara");
    },
  });
};

export const useCancelEventMutation = (slug?: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      eventId,
      participantId,
    }: {
      eventId: string;
      participantId: string;
    }) => cancelParticipant(eventId, participantId),
    onSuccess: (response, { eventId }) => {
      if (!response.success) {
        toast.error("Gagal membatalkan", { description: response.error });
        return;
      }

      toast.warning("Partisipasi dibatalkan", {
        description: response.message,
      });

      queryClient.invalidateQueries({ queryKey: ["events"] });
      queryClient.invalidateQueries({
        queryKey: slug ? ["events_by_slug", slug] : ["events_by_slug"],
      });
      queryClient.invalidateQueries({ queryKey: ["participants", eventId] });
    },
    onError: () => {
      toast.error("Terjadi kesalahan saat membatalkan partisipasi");
    },
  });
};
