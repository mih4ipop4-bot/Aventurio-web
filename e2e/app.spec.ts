import { readFile } from 'node:fs/promises'
import { expect, test } from '@playwright/test'

test('completes a full age-adapted learning mission', async ({ page }) => {
  await page.goto('./')
  await page.getByRole('link', { name: /Învățare/i }).click()
  await page.getByLabel('Alege grupa de vârstă').selectOption('early')

  const curriculum = page.locator('.curriculum-path').first()
  await expect(curriculum.getByRole('heading', { name: 'Misiuni și niveluri' })).toBeVisible()
  await curriculum.getByRole('button', { name: 'Începe' }).click()
  await expect(curriculum.getByRole('heading', { name: 'Detectivii culorilor' })).toBeVisible()

  await curriculum.getByRole('button', { name: 'Galben' }).click()
  await curriculum.getByRole('button', { name: /Următoarea întrebare/ }).click()
  await curriculum.getByRole('button', { name: 'Portocaliu' }).click()
  await curriculum.getByRole('button', { name: /Următoarea întrebare/ }).click()
  await curriculum.getByRole('button', { name: 'Frunza' }).click()
  await curriculum.getByRole('button', { name: /Următoarea întrebare/ }).click()
  await curriculum.getByRole('button', { name: 'Fals' }).click()
  await curriculum.getByRole('button', { name: /Următoarea întrebare/ }).click()

  await curriculum.getByRole('button', { name: 'Umezim mâinile' }).click()
  await curriculum.getByRole('button', { name: 'Punem săpun' }).click()
  await curriculum.getByRole('button', { name: 'Clătim mâinile' }).click()
  await curriculum.getByRole('button', { name: /Următoarea întrebare/ }).click()

  await curriculum.getByRole('button', { name: 'Pisică' }).click()
  await curriculum.getByRole('button', { name: 'Căsuță' }).click()
  await curriculum.getByRole('button', { name: 'Pește' }).click()
  await curriculum.getByRole('button', { name: 'Apă' }).click()
  await curriculum.getByRole('button', { name: 'Pasăre' }).click()
  await curriculum.getByRole('button', { name: 'Cuib' }).click()
  await curriculum.getByRole('button', { name: /Următoarea întrebare/ }).click()

  const letters = curriculum.locator('.curriculum-word-tiles')
  await letters.getByRole('button', { name: 'M' }).click()
  await letters.getByRole('button', { name: 'I' }).click()
  await letters.getByRole('button', { name: 'A' }).click()
  await letters.getByRole('button', { name: 'U' }).click()
  await curriculum.getByRole('button', { name: /Verifică/ }).click()
  await curriculum.getByRole('button', { name: /Următoarea întrebare/ }).click()

  await curriculum.getByRole('spinbutton').fill('3')
  await curriculum.getByRole('button', { name: /Verifică răspunsul/ }).click()
  await curriculum.getByRole('button', { name: /Vezi rezultatul/ }).click()
  await expect(curriculum.getByRole('heading', { name: 'Nivel trecut!' })).toBeVisible()
})

test('switches the learning path to English', async ({ page }) => {
  await page.goto('invatare')
  await page.getByRole('button', { name: 'EN', exact: true }).click()
  await page.getByLabel('Choose an age group').selectOption('early')
  const curriculum = page.locator('.curriculum-path').first()
  await expect(curriculum.getByRole('heading', { name: 'Missions and levels' })).toBeVisible()
  await curriculum.getByRole('button', { name: 'Start' }).click()
  await expect(curriculum.getByText('What color is a ripe banana?')).toBeVisible()
})

test('keeps the application shell available after the PWA is installed and the browser goes offline', async ({ page, context }) => {
  await page.goto('./')
  await page.evaluate(async () => {
    if (!('serviceWorker' in navigator)) throw new Error('Service workers are unavailable')
    await navigator.serviceWorker.ready
  })
  await page.reload()
  await page.waitForFunction(() => Boolean(navigator.serviceWorker.controller))
  // Cache the lazy-loaded parent dashboard chunk before testing offline navigation.
  await page.locator('.parent-button').click()
  await expect(page.getByLabel('PIN', { exact: true })).toBeVisible()
  await page.goto('aventuri')
  await expect(page.getByRole('heading', { name: 'Harta micilor aventuri' })).toBeVisible()
  await context.setOffline(true)
  await page.reload()
  await expect(page.locator('.brand')).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Harta micilor aventuri' })).toBeVisible()
})


test('keeps the learning path usable on narrow phone and tablet viewports', async ({ page }) => {
  for (const viewport of [{ width: 390, height: 844 }, { width: 768, height: 1024 }]) {
    await page.setViewportSize(viewport)
    await page.goto('./')
    await page.getByRole('link', { name: /Învățare/i }).click()
    await page.getByLabel('Alege grupa de vârstă').selectOption('early')

    const curriculum = page.locator('.curriculum-path').first()
    await expect(curriculum.getByRole('heading', { name: 'Misiuni și niveluri' })).toBeVisible()
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true)
    await curriculum.getByRole('button', { name: 'Începe' }).click()
    await expect(curriculum.getByRole('heading', { name: 'Detectivii culorilor' })).toBeVisible()
  }
})


test('supports keyboard access to the skip link and main content', async ({ page }) => {
  await page.goto('./')
  await page.keyboard.press('Tab')
  const skipLink = page.getByRole('link', { name: /Sari la conținut|Skip to content/i })
  await expect(skipLink).toBeFocused()
  await expect(skipLink).toBeVisible()
  await page.keyboard.press('Enter')
  await expect(page.locator('#main-content')).toBeFocused()
})

test('supports keyboard operation of the game selector and quiz answers', async ({ page }) => {
  await page.goto('jocuri')
  const logicLink = page.getByRole('link', { name: /Quiz de logică/i })
  await logicLink.focus()
  await page.keyboard.press('Enter')

  const quiz = page.locator('.logic-card')
  await expect(quiz.getByRole('heading', { name: 'Gândește și descoperă' })).toBeVisible()
  const correctAnswer = quiz.getByRole('button', { name: '🔴' })
  await correctAnswer.focus()
  await page.keyboard.press('Enter')
  await expect(quiz.locator('.quiz-feedback')).toContainText('Exact!')
})


test('keeps interactive adventure missions usable on phone and tablet', async ({ page }) => {
  for (const viewport of [{ width: 390, height: 844 }, { width: 768, height: 1024 }]) {
    await page.setViewportSize(viewport)
    // AdventureWorld defaults to David (preschool) when no guide was selected.
    // This test exercises Gabriel's early-age mission, so select him explicitly.
    await page.addInitScript(() => localStorage.setItem('aventurio-juno-guide', 'gabriel'))
    await page.goto('aventuri')
    await expect(page.getByRole('heading', { name: 'Harta micilor aventuri' })).toBeVisible()
    await page.getByRole('link', { name: /Culorile pădurii/ }).click()
    await expect(page.getByRole('heading', { name: 'Ce culoare are de obicei iarba?' })).toBeVisible()
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true)
  }
})

test('locks parent dashboard after reload and hides child details until PIN verification', async ({ page }) => {
  await page.goto('parinti')
  await page.getByLabel('PIN', { exact: true }).fill('4826')
  await page.getByLabel('Confirmă PIN-ul').fill('4826')
  await page.getByRole('button', { name: 'Salvează PIN-ul' }).click()
  await expect(page.getByRole('heading', { name: 'Zona părinților' })).toBeVisible()

  await page.getByLabel('Prenumele copilului').fill('David')
  await page.getByLabel('Vârsta').selectOption('8')
  await page.getByRole('button', { name: /Creează profil/ }).click()
  await expect(page.locator('.profile-list')).toContainText('David')

  await page.reload()
  await expect(page.getByLabel('PIN', { exact: true })).toBeVisible()
  await expect(page.getByText('David', { exact: true })).toHaveCount(0)
  await expect(page.getByRole('heading', { name: 'Zona părinților' })).toHaveCount(0)

  await page.getByLabel('PIN', { exact: true }).fill('1111')
  await page.getByRole('button', { name: 'Deblochează zona părinților' }).click()
  await expect(page.getByRole('alert')).toBeVisible()
  await expect(page.getByText('David', { exact: true })).toHaveCount(0)

  await page.getByLabel('PIN', { exact: true }).fill('4826')
  await page.getByRole('button', { name: 'Deblochează zona părinților' }).click()
  await expect(page.getByRole('heading', { name: 'Zona părinților' })).toBeVisible()
  await expect(page.locator('.profile-list')).toContainText('David')
})

test('keeps the parent dashboard and profile form usable on a phone', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('parinti')
  await page.getByLabel('PIN', { exact: true }).fill('1234')
  await page.getByLabel('Confirmă PIN-ul').fill('1234')
  await page.getByRole('button', { name: 'Salvează PIN-ul' }).click()
  await expect(page.getByRole('heading', { name: 'Zona părinților' })).toBeVisible()
  await page.getByLabel('Prenumele copilului').fill('David')
  await page.getByLabel('Vârsta').selectOption('4')
  await page.getByRole('button', { name: /Creează profil/ }).click()
  await expect(page.locator('.profile-item.active .profile-select')).toBeVisible()
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true)
})

test('keeps the parent dashboard and profile form usable on a tablet', async ({ page }) => {
  await page.setViewportSize({ width: 768, height: 1024 })
  await page.goto('parinti')
  await page.getByLabel('PIN', { exact: true }).fill('1234')
  await page.getByLabel('Confirmă PIN-ul').fill('1234')
  await page.getByRole('button', { name: 'Salvează PIN-ul' }).click()
  await expect(page.getByRole('heading', { name: 'Zona părinților' })).toBeVisible()
  await page.getByLabel('Prenumele copilului').fill('David')
  await page.getByLabel('Vârsta').selectOption('4')
  await page.getByRole('button', { name: /Creează profil/ }).click()
  await expect(page.locator('.profile-item.active .profile-select')).toBeVisible()
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true)
})


test('exports and restores a validated family backup without exporting the parent PIN', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('parinti')
  await page.getByLabel('PIN', { exact: true }).fill('1234')
  await page.getByLabel('Confirmă PIN-ul').fill('1234')
  await page.getByRole('button', { name: 'Salvează PIN-ul' }).click()
  await expect(page.getByRole('heading', { name: 'Zona părinților' })).toBeVisible()

  await page.getByLabel('Prenumele copilului').fill('David')
  await page.getByLabel('Vârsta').selectOption('4')
  await page.getByRole('button', { name: /Creează profil/ }).click()
  await expect(page.locator('.profile-item.active .profile-select')).toContainText('David')

  const downloadPromise = page.waitForEvent('download')
  await page.getByRole('button', { name: 'Descarcă copia de siguranță' }).click()
  const download = await downloadPromise
  expect(download.suggestedFilename()).toMatch(/^aventurio-backup-.*\.json$/)
  const backupPath = await download.path()
  if (!backupPath) throw new Error('The backup download did not produce a file')
  const backup = JSON.parse(await readFile(backupPath, 'utf8'))
  expect(backup.profiles).toHaveLength(1)
  expect(backup.settings).not.toHaveProperty('parentPinHash')
  expect(backup.settings).not.toHaveProperty('parentPinSalt')

  await page.getByRole('button', { name: 'Șterge profilul David' }).click()
  await page.getByRole('alertdialog').getByRole('button', { name: 'Șterge profilul' }).click()
  await expect(page.locator('.profile-list')).toHaveCount(0)
  await page.locator('input[type="file"]').setInputFiles(backupPath)
  await expect(page.getByRole('status')).toContainText('Copie validă: 1 profiluri')
  await page.getByRole('button', { name: 'Înlocuiește datele locale și restaurează' }).click()
  const restoreDialog = page.getByRole('alertdialog')
  await expect(restoreDialog).toBeVisible()
  await expect(restoreDialog).toContainText('PIN-ul local al acestui dispozitiv va fi păstrat')
  await restoreDialog.getByRole('button', { name: 'Confirmă restaurarea' }).click()
  await expect(page.locator('.profile-item.active .profile-select')).toContainText('David')

  await page.getByRole('button', { name: 'Blochează zona părinților' }).click()
  await page.getByLabel('PIN', { exact: true }).fill('1234')
  await page.getByRole('button', { name: 'Deblochează zona părinților' }).click()
  await expect(page.getByRole('heading', { name: 'Zona părinților' })).toBeVisible()
})


test('keeps adventure progress offline and isolated between child profiles', async ({ page, context }) => {
  await page.goto('parinti')
  await page.getByLabel('PIN', { exact: true }).fill('1234')
  await page.getByLabel('Confirmă PIN-ul').fill('1234')
  await page.getByRole('button', { name: 'Salvează PIN-ul' }).click()
  await expect(page.getByRole('heading', { name: 'Zona părinților' })).toBeVisible()

  await page.getByLabel('Prenumele copilului').fill('David')
  await page.getByLabel('Vârsta').selectOption('4')
  await page.getByRole('button', { name: /Creează profil/ }).click()
  await expect(page.locator('.profile-list')).toContainText('David')
  await page.getByLabel('Prenumele copilului').fill('Liana')
  await page.getByLabel('Vârsta').selectOption('7')
  await page.getByRole('button', { name: /Creează profil/ }).click()
  await expect(page.locator('.profile-list')).toContainText('Liana')
  await expect(page.locator('.profile-list')).toContainText('David')

  await page.locator('.profile-item').filter({ hasText: 'David' }).locator('.profile-select').click()
  await expect(page.locator('.profile-item.active .profile-select')).toContainText('David')
  await page.goto('aventuri')
  await expect(page.getByRole('heading', { name: 'Harta micilor aventuri' })).toBeVisible()
  await page.evaluate(async () => {
    if (!('serviceWorker' in navigator)) throw new Error('Service workers are unavailable')
    await navigator.serviceWorker.ready
  })
  await page.waitForFunction(() => Boolean(navigator.serviceWorker.controller))
  await context.setOffline(true)
  await page.getByRole('link', { name: /Culorile pădurii/ }).click()
  await page.getByRole('button', { name: 'Verde' }).click()
  await expect(page.getByText(/Iarba sănătoasă este de obicei verde/)).toBeVisible()
  await page.reload()
  // Reload keeps the deep-linked mission page; return to the map before opening the parent area.
  await expect(page.getByRole('heading', { name: 'Culorile pădurii' })).toBeVisible()
  await page.getByRole('link', { name: /Toate misiunile/ }).click()
  await expect(page.getByRole('heading', { name: 'Harta micilor aventuri' })).toBeVisible()

  // Open the parent dashboard from the adventure using the app's in-app navigation while offline.
  await page.locator('.parent-button').click()
  await expect(page.getByLabel('PIN', { exact: true })).toBeVisible()
  await page.getByLabel('PIN', { exact: true }).fill('1234')
  await page.getByRole('button', { name: 'Deblochează zona părinților' }).click()
  await expect(page.locator('.profile-list')).toContainText('Liana')
  await expect(page.locator('.profile-list')).toContainText('David')
  await page.locator('.profile-item').filter({ hasText: 'Liana' }).locator('.profile-select').click()
  await expect(page.getByText('Progresul va apărea aici după primele activități.')).toBeVisible()
  await expect(page.locator('.progress-stats')).toContainText('0')
  await page.locator('.profile-item').filter({ hasText: 'David' }).locator('.profile-select').click()
  await expect(page.locator('.progress-stats')).toContainText('1')
  await expect(page.locator('.progress-list')).toContainText('Misiune de explorare')
  await expect(page.locator('.progress-stats')).toContainText('3 ⭐')
  await context.setOffline(false)
})


test('requires confirmation before deleting a child profile', async ({ page }) => {
  await page.goto('parinti')
  await page.getByLabel('PIN', { exact: true }).fill('1234')
  await page.getByLabel('Confirmă PIN-ul').fill('1234')
  await page.getByRole('button', { name: 'Salvează PIN-ul' }).click()
  await expect(page.getByRole('heading', { name: 'Zona părinților' })).toBeVisible()

  await page.getByLabel('Prenumele copilului').fill('David')
  await page.getByLabel('Vârsta').selectOption('4')
  await page.getByRole('button', { name: /Creează profil/ }).click()
  await expect(page.locator('.profile-list')).toContainText('David')

  await page.getByRole('button', { name: 'Șterge profilul David' }).click()
  const dialog = page.getByRole('alertdialog')
  await expect(dialog).toBeVisible()
  await expect(dialog).toContainText('tot progresul asociat')
  await expect(dialog.getByRole('button', { name: 'Păstrează profilul' })).toBeFocused()
  await page.keyboard.press('Shift+Tab')
  await expect(dialog.getByRole('button', { name: 'Șterge profilul' })).toBeFocused()
  await page.keyboard.press('Tab')
  await expect(dialog.getByRole('button', { name: 'Păstrează profilul' })).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(dialog).toHaveCount(0)
  await expect(page.getByRole('button', { name: 'Șterge profilul David' })).toBeFocused()
  await expect(page.locator('.profile-list')).toContainText('David')

  await page.getByRole('button', { name: 'Șterge profilul David' }).click()
  await page.getByRole('alertdialog').getByRole('button', { name: 'Șterge profilul' }).click()
  await expect(page.locator('.profile-list')).toHaveCount(0)
  await expect(page.getByText('Încă nu există profiluri.')).toBeVisible()
})


test('keeps the daily screen-time alert accessible and non-dismissible by keyboard', async ({ page }) => {
  await page.goto('parinti')
  await page.getByLabel('PIN', { exact: true }).fill('1234')
  await page.getByLabel('Confirmă PIN-ul').fill('1234')
  await page.getByRole('button', { name: 'Salvează PIN-ul' }).click()
  await expect(page.getByRole('heading', { name: 'Zona părinților' })).toBeVisible()
  await page.getByLabel('Timp zilnic de utilizare').selectOption('15')
  await page.getByRole('button', { name: 'Blochează zona părinților' }).click()

  await page.evaluate(() => {
    const now = new Date()
    const day = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`
    localStorage.setItem(`aventurio-screen-time-${day}`, '15')
  })
  await page.goto('./')

  const dialog = page.getByRole('alertdialog')
  await expect(dialog).toBeVisible()
  const parentLink = dialog.getByRole('link')
  await expect(parentLink).toBeFocused()
  await page.keyboard.press('Tab')
  await expect(parentLink).toBeFocused()
  await page.keyboard.press('Shift+Tab')
  await expect(parentLink).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(dialog).toBeVisible()
  await expect(parentLink).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL(/parinti$/)
  await expect(page.getByRole('alertdialog')).toHaveCount(0)
})

test('keeps the expanded games and creative studio usable across phone, tablet and desktop', async ({ page }) => {
  for (const viewport of [{ width: 390, height: 844 }, { width: 768, height: 1024 }, { width: 1280, height: 900 }]) {
    await page.setViewportSize(viewport)
    await page.goto('jocuri')
    await page.getByRole('link', { name: /Detectivul de cuvinte/ }).click()
    await expect(page.locator('.game-detail-heading h1')).toHaveText('Detectivul de cuvinte')
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true)

    await page.goto('atelier')
    await expect(page.getByRole('heading', { name: 'Desenează o lume minunată!' })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Desenele mele salvate' })).toBeVisible()
    await expect(page.getByLabel('Numele desenului')).toBeVisible()
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true)
  }
})

test('restores a saved creative project after an offline PWA reload', async ({ page, context }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('atelier')
  await expect(page.getByRole('heading', { name: 'Desenează o lume minunată!' })).toBeVisible()

  await page.evaluate(async () => {
    if (!('serviceWorker' in navigator)) throw new Error('Service workers are unavailable')
    await navigator.serviceWorker.ready
  })
  await page.reload()
  await page.waitForFunction(() => Boolean(navigator.serviceWorker.controller))

  const canvas = page.getByRole('img', { name: /planșă de desen/i })
  await canvas.click({ position: { x: 50, y: 50 } })
  await expect(canvas.locator('polyline')).toHaveCount(1)
  await page.getByLabel('Numele desenului').fill('Desen offline')
  await page.getByRole('button', { name: 'Salvează proiectul' }).click()
  await expect(page.getByText('Desen offline')).toBeVisible()
  await expect.poll(() => page.evaluate(() => JSON.parse(localStorage.getItem('aventurio-drawing-projects-v1') ?? '[]').length)).toBe(1)

  await context.setOffline(true)
  await page.reload()
  await expect(page.getByRole('heading', { name: 'Desenele mele salvate' })).toBeVisible()
  await expect(page.getByText('Desen offline')).toBeVisible()
  await expect(page.getByRole('button', { name: 'Deschide' })).toBeVisible()
  await context.setOffline(false)
})

test('checks accessible control names and responsive layout across every main module', async ({ page }) => {
  const routes = ['./', 'aventuri', 'jocuri', 'invatare', 'atelier', 'povesti', 'credinta', 'parinti']
  for (const width of [390, 1280]) {
    await page.setViewportSize({ width, height: width === 390 ? 844 : 900 })
    for (const route of routes) {
      await page.goto(route)
      await expect(page.locator('main').first()).toBeVisible()
      await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true)
      const unnamedControls = await page.evaluate(() => {
        const visible = (element: Element) => (element as HTMLElement).getClientRects().length > 0 && !(element.closest('details') && !element.closest('details')?.hasAttribute('open'))
        const controls = [...document.querySelectorAll('button, a, input, select, textarea')]
          .filter(element => visible(element) && element.getAttribute('aria-hidden') !== 'true')
        return controls.filter(element => {
          const labelledBy = element.getAttribute('aria-labelledby')
          const referenced = labelledBy ? labelledBy.split(/\s+/).map(id => document.getElementById(id)?.textContent ?? '').join(' ').trim() : ''
          if (element.matches('input, select, textarea')) {
            const input = element as HTMLInputElement
            return !(input.getAttribute('aria-label') || referenced || input.labels?.length)
          }
          const html = element as HTMLElement
          return !(html.getAttribute('aria-label') || referenced || html.innerText?.trim() || html.getAttribute('title'))
        }).map(element => element.tagName.toLowerCase() + (element.id ? '#' + element.id : ''))
      })
      expect(unnamedControls, 'Visible controls should have accessible names on ' + route).toEqual([])
    }
  }
})


// Full guide journeys: profile (age matched to the guide) -> explicit guide
// selection on the home map -> the guide's character path -> an age-matched
// mission on the adventure map -> completing a path mission activity ->
// stars and the ticked path station still there after a refresh.
// AdventureWorld shows missions by the active profile's age, while the
// character path ticks from catalog activity ids, so each journey completes
// a real path activity (Cuvintele magice / Podul Cifrelor / Constituția
// clasei) rather than an adventure-mission-* question.
const guideJourneys = [
  {
    guide: 'Gabriel',
    profileAge: '3',
    greeting: /Sunt Gabriel/,
    pathHeading: 'Traseul lui Gabriel: Prima mea aventură',
    pathTotal: 7,
    pathMission: 'Cuvintele magice',
    ageHeading: '3–4 ani',
    adventureMission: /Culorile pădurii/,
    hiddenAdventureMission: /Drumul în siguranță/,
    // CivicHub opens on Cuvintele magice by default; Gabriel's early
    // category shortens the quiz to the first 3 rounds.
    activitySelector: null,
    activityCard: 'Cuvintele magice',
    answers: ['Te rog', 'Mulțumesc', 'Iartă-mă'],
    doneText: /Cuvintele magice deschid inimi/
  },
  {
    guide: 'David',
    profileAge: '6',
    greeting: /Sunt David/,
    pathHeading: 'Traseul lui David: Descoperitorul',
    pathTotal: 8,
    pathMission: 'Misiunea: Podul Cifrelor',
    ageHeading: '5–6 ani',
    adventureMission: /Drumul în siguranță/,
    hiddenAdventureMission: /Călătoria unei picături/,
    // AdventureWorld opens on Podul Cifrelor by default; these are the
    // preschool (5–6) plank answers.
    activitySelector: null,
    activityCard: 'Misiunea: Podul Cifrelor',
    answers: ['9', '13', '18', '12'],
    doneText: /Podul e reparat/
  },
  {
    guide: 'Liana',
    profileAge: '8',
    greeting: /Sunt Liana/,
    pathHeading: 'Traseul lui Liana: Căutătoarea de cunoaștere',
    pathTotal: 8,
    pathMission: 'Constituția clasei',
    ageHeading: '7–10 ani',
    adventureMission: /Călătoria unei picături/,
    hiddenAdventureMission: /Culorile pădurii/,
    activitySelector: /Constituția clasei/,
    activityCard: 'Constituția clasei',
    answers: [
      'Ascultăm când vorbește altcineva',
      'Ne respectăm unii pe alții',
      'Ajutăm colegul care are nevoie',
      'Păstrăm ordinea și curățenia',
      'Venim la timp și pregătiți'
    ],
    doneText: /Constituția clasei e gata/
  }
] as const

for (const journey of guideJourneys) {
  test(`completes the full ${journey.guide} guide journey and keeps stars and path progress after refresh`, async ({ page }) => {
    // A profile whose age matches the guide, so progress is recorded and
    // the adventure map shows that age group's missions.
    await page.goto('parinti')
    await page.getByLabel('PIN', { exact: true }).fill('1234')
    await page.getByLabel('Confirmă PIN-ul').fill('1234')
    await page.getByRole('button', { name: 'Salvează PIN-ul' }).click()
    await expect(page.getByRole('heading', { name: 'Zona părinților' })).toBeVisible()
    await page.getByLabel('Prenumele copilului').fill('Explorator')
    await page.getByLabel('Vârsta').selectOption(journey.profileAge)
    await page.getByRole('button', { name: /Creează profil/ }).click()
    await expect(page.locator('.profile-item.active .profile-select')).toContainText('Explorator')

    // Select the guide explicitly on the home map (never rely on the
    // default or on the profile-age suggestion).
    await page.goto('./')
    await page.locator('details.juno-home-more > summary').click()
    const guidePicker = page.getByRole('group', { name: 'Alege ghidul tău' })
    const guideButton = guidePicker.getByRole('button', { name: journey.guide, exact: true })
    await guideButton.click()
    await expect(guideButton).toHaveAttribute('aria-pressed', 'true')
    await expect(page.locator('.juno-bubble')).toContainText(journey.greeting)

    const path = page.locator('.character-path')
    await expect(path.getByRole('heading', { name: journey.pathHeading })).toBeVisible()
    await expect(path.locator('.character-path-progress')).toContainText(`0 / ${journey.pathTotal} misiuni îndeplinite`)
    await expect(path.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '0')
    const station = path.locator('.character-path-station').filter({ hasText: journey.pathMission })
    await expect(station).toBeVisible()

    // Follow the path mission link to the adventure map and check the
    // age-matched missions: this group's mission is there, another
    // age group's mission is not.
    await station.getByRole('link', { name: /Mergi la misiune/ }).click()
    await expect(page.getByRole('heading', { name: 'Harta micilor aventuri' })).toBeVisible()
    await expect(page.getByRole('heading', { name: journey.ageHeading, exact: true })).toBeVisible()
    await expect(page.getByRole('link', { name: journey.adventureMission })).toBeVisible()
    await expect(page.getByRole('link', { name: journey.hiddenAdventureMission })).toHaveCount(0)

    // Verify the dedicated mission page, then open the special activities hub
    // where the activity linked from this character-path station lives.
    await page.getByRole('link', { name: journey.adventureMission }).click()
    await expect(page.getByRole('heading', { name: journey.adventureMission })).toBeVisible()
    await page.getByRole('link', { name: /Toate misiunile/ }).click()
    await page.getByRole('link', { name: /Activități speciale și Micii Cetățeni/ }).click()
    await expect(page.getByRole('heading', { name: 'Activități speciale' })).toBeVisible()

    // Complete the path mission activity itself.
    if (journey.activitySelector) {
      await page.getByRole('button', { name: journey.activitySelector }).click()
    }
    const activity = page.getByRole('region', { name: journey.activityCard })
    await expect(activity).toBeVisible()
    for (const answer of journey.answers) {
      await activity.getByRole('button', { name: answer, exact: true }).click()
    }
    await expect(activity.getByText(journey.doneText)).toBeVisible()

    // Progress survives a refresh: back home, the guide is still selected,
    // the explorer stars show the completed activity and the path station
    // is ticked.
    await page.reload()
    await expect(page.getByRole('heading', { name: 'Harta micilor aventuri' })).toBeVisible()
    await page.goto('./')
    await page.locator('details.juno-home-more > summary').click()
    await expect(guidePicker.getByRole('button', { name: journey.guide, exact: true })).toHaveAttribute('aria-pressed', 'true')
    await expect(page.locator('.juno-stars-total')).toContainText('⭐ 3')
    await expect(page.locator('.juno-stars-counter')).toContainText('Ai strâns 3 stele de explorator!')
    await expect(path.getByRole('heading', { name: journey.pathHeading })).toBeVisible()
    await expect(path.locator('.character-path-progress')).toContainText(`1 / ${journey.pathTotal} misiuni îndeplinite`)
    await expect(path.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '1')
    await expect(station).toContainText('Îndeplinită')
    await expect(station.getByRole('link', { name: /Joacă din nou/ })).toBeVisible()
  })
}

test('keeps the guide picker and character path usable on a narrow phone without horizontal overflow', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 })
  await page.goto('./')
  await page.locator('details.juno-home-more > summary').click()
  const guidePicker = page.getByRole('group', { name: 'Alege ghidul tău' })
  const path = page.locator('.character-path')
  for (const { guide, pathHeading } of guideJourneys) {
    const guideButton = guidePicker.getByRole('button', { name: guide, exact: true })
    await guideButton.click()
    await expect(guideButton).toHaveAttribute('aria-pressed', 'true')
    await expect(path.getByRole('heading', { name: pathHeading })).toBeVisible()
    await expect(path.locator('.character-path-progress')).toBeVisible()
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true)
  }

  // From Liana's path into her age group's adventure missions, still on
  // the narrow phone: mission and activity card reachable, no overflow.
  const station = path.locator('.character-path-station').filter({ hasText: 'Constituția clasei' })
  await station.getByRole('link', { name: /Mergi la misiune/ }).click()
  await expect(page.getByRole('heading', { name: 'Harta micilor aventuri' })).toBeVisible()
  await expect(page.getByRole('link', { name: /Călătoria unei picături/ })).toBeVisible()
  await page.getByRole('link', { name: /Activități speciale și Micii Cetățeni/ }).click()
  await page.getByRole('button', { name: /Constituția clasei/ }).click()
  await expect(page.getByRole('region', { name: 'Constituția clasei' })).toBeVisible()
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true)
})
