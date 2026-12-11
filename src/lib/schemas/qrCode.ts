import { z } from 'zod'

export const qrCodeSchema = z.object({
  destinationUrl: z.string().url('Invalid destination URL'),
  title: z.string().optional(),
  tags: z.string().optional(),
  qrShape: z.enum(['square', 'rounded']),
  qrColor: z.string(),
  qrBackgroundColor: z.string(),
  qrIcon: z.string().nullable().optional(),
})

export type QrCodeFormData = z.infer<typeof qrCodeSchema>
