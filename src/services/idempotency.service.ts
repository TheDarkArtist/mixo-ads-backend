const store = new Map<string, any>()

const exists = (key: string) => store.has(key)
const get = (key: string) => store.get(key)
const save = (key: string, value: any) => store.set(key, value)

export default { exists, get, save }
