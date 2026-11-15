import { Gift, GiftClaim } from '../schema'

export function getGiftStatus(
  giftId: string,
  claims: GiftClaim[],
  currentWriterId: string
): Gift['status'] {
  const giftClaims = claims.filter((claim) => claim.giftId === giftId)

  if (giftClaims.length === 0) {
    return 'available'
  }

  const isMine = giftClaims.some((claim) => claim.claimedBy === currentWriterId)

  if (giftClaims.length > 1) {
    return 'conflicted'
  }

  return isMine ? 'mine' : 'other'
}
