import qrcode from 'qrcode-generator'

const qrCache = new Map<string, string>()

export function generatePropertyQrDataUrl(
  propertyId: string,
  cellSize = 6,
  margin = 4,
): string {
  const cached = qrCache.get(propertyId)
  if (cached) return cached

  const qr = qrcode(0, 'M')
  qr.addData(propertyId)
  qr.make()
  const dataUrl = qr.createDataURL(cellSize, margin)
  qrCache.set(propertyId, dataUrl)
  return dataUrl
}
