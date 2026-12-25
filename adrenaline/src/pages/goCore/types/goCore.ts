import type { LegalPageType } from "../../legal/types/legalProps"

export type GoCoreProps = {
  storageError: string
  onAccept: () => void
  onOpenLegal: (type: LegalPageType) => void
}
