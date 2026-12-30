export type AventurioCharacter = {
  id: 'david' | 'liana' | 'gabriel'
  name: string
  age: number
  emoji: string
  role: string
  color: 'blue' | 'pink' | 'green'
  introduction: string
}

export const characters: AventurioCharacter[] = [
  { id: 'david', name: 'David', age: 6, emoji: '🧒', role: 'Explorator curajos', color: 'blue', introduction: 'Îi place să descopere locuri noi și să rezolve provocări.' },
  { id: 'liana', name: 'Liana', age: 7, emoji: '👧', role: 'Creatoare de povești', color: 'pink', introduction: 'Are imaginație bogată și găsește idei creative.' },
  { id: 'gabriel', name: 'Gabriel', age: 3, emoji: '👦', role: 'Micul curios', color: 'green', introduction: 'Învață prin joacă și observă fiecare lucru minunat.' }
]
