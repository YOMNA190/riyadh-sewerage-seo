import { z } from "zod";
import { createRouter, publicQuery } from "./middleware";
import {
  listCalls,
  createCall,
  updateCallStatus,
  deleteCall,
  getCallSummary,
} from "./queries/calls";
import {
  getDistrictStats,
  getWeeklyStats,
  getAvgResponse,
  getHourlyResponse,
} from "./queries/performance";

export const appRouter = createRouter({
  ping: publicQuery.query(() => ({ ok: true, ts: Date.now() })),

  call: createRouter({
    list: publicQuery
      .input(z.object({ status: z.string().optional(), limit: z.number().optional() }).optional())
      .query(({ input }) => listCalls(input)),

    create: publicQuery
      .input(
        z.object({
          phone: z.string().min(1),
          source: z.enum(["website", "whatsapp", "phone", "referral"]),
          district: z.string().optional(),
          serviceType: z.string().optional(),
          notes: z.string().optional(),
        })
      )
      .mutation(({ input }) => createCall(input)),

    updateStatus: publicQuery
      .input(
        z.object({
          id: z.number(),
          status: z.enum(["new", "in_progress", "completed", "cancelled"]),
        })
      )
      .mutation(({ input }) => updateCallStatus(input.id, input.status)),

    delete: publicQuery
      .input(z.object({ id: z.number() }))
      .mutation(({ input }) => deleteCall(input.id)),

    summary: publicQuery.query(() => getCallSummary()),
  }),

  performance: createRouter({
    summary: publicQuery.query(async () => {
      const summary = await getCallSummary();
      const avgResponse = await getAvgResponse();
      return {
        ...summary,
        avgResponseMin: avgResponse,
        completionRate:
          summary.totalCalls > 0
            ? Math.round((summary.totalCompleted / summary.totalCalls) * 100)
            : 0,
      };
    }),

    byDistrict: publicQuery.query(() => getDistrictStats()),

    weekly: publicQuery.query(() => getWeeklyStats()),

    hourlyResponse: publicQuery.query(() => getHourlyResponse()),
  }),
});

export type AppRouter = typeof appRouter;
