import { z } from 'zod'

export const shortLinkSchema = z.object({
  destinationUrl: z.string().url('Invalid destination URL'),
  title: z.string().optional(),
  tags: z.string().optional(),
  includeQr: z.boolean(),
})

export type ShortLinkFormData = z.infer<typeof shortLinkSchema>
