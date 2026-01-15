export function sleep(t = 500) {
  return new Promise(resolve => setTimeout(resolve, t))
}
