import type { LegalPageType } from "../types/legalProps"

export type GoCoreProps = {
  storageError: string
  onAccept: () => void
  onOpenLegal: (type: LegalPageType) => void
}
