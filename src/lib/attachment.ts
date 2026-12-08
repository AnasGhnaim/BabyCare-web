import { z } from 'zod'

/** An uploaded file as the API returns it. */
export const attachmentSchema = z.object({
  name: z.string(),
  size: z.number(),
  type: z.string(),
  url: z.string(),
})
export type Attachment = z.infer<typeof attachmentSchema>

export const MAX_ATTACHMENT_BYTES = 5 * 1024 * 1024
export const DOCUMENT_TYPES = ['application/pdf', 'image/jpeg', 'image/png']

/**
 * A file field's value: a new File to upload, the Attachment already saved (kept as is),
 * or null for none. Messages are i18n keys.
 */
export const attachmentFieldSchema = z
  .union([
    z
      .instanceof(File)
      .refine((file) => DOCUMENT_TYPES.includes(file.type), 'validation.fileType')
      .refine((file) => file.size <= MAX_ATTACHMENT_BYTES, 'validation.fileTooLarge'),
    attachmentSchema,
  ])
  .nullable()
export type AttachmentField = z.infer<typeof attachmentFieldSchema>

export const MAX_LOGO_BYTES = 2 * 1024 * 1024
export const IMAGE_TYPES = ['image/png', 'image/jpeg', 'image/webp']

/** An image field's value: a new File to upload, the saved image URL (kept as is), or null for none. */
export const imageFieldSchema = z
  .union([
    z
      .instanceof(File)
      .refine((file) => IMAGE_TYPES.includes(file.type), 'validation.imageType')
      .refine((file) => file.size <= MAX_LOGO_BYTES, 'validation.imageTooLarge'),
    z.string(),
  ])
  .nullable()
export type ImageField = z.infer<typeof imageFieldSchema>
