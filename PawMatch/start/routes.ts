/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import { middleware } from '#start/kernel'
import { controllers } from '#generated/controllers'
import router from '@adonisjs/core/services/router'
import app from '@adonisjs/core/services/app'
import db from '@adonisjs/lucid/services/db'
import hash from '@adonisjs/core/services/hash'


//Registrierungsroute 
  
async function emailExists(email: string) {
  const user = await db.from('users').where('email', email).first()
  const shelter = await db.from('shelters').where('email', email).first()

  if (user || shelter) {
    return true
  }
  return false
}

   //Registrierung für Interessenten

 router.get('/register/user', async ({ view }) => {
  return view.render('pages/register_user', { error: null })
})

router.post('/register/user', async ({ request, view, response }) => {
  const firstname = request.input('firstname')
  const lastname = request.input('lastname')
  const email = request.input('email')
  const location = request.input('location')
  const password = request.input('password')
  const passwordRepeat = request.input('passwordRepeat')

  if (firstname === undefined || lastname === undefined || email === undefined || location === undefined ||
      password === undefined || passwordRepeat === undefined) {
    return view.render('pages/register_user', { error: 'Erwartete Felder fehlen.' })
  }

  if (firstname === null || lastname === null || email === null || location === null ||
      password === null || passwordRepeat === null) {
    return view.render('pages/register_user', { error: 'Bitte alle Pflichtfelder ausfüllen.' })
  }

  if (password.length < 8) {
    return view.render('pages/register_user', { error: 'Das Passwort braucht mindestens 8 Zeichen.' })
  }

  if (password !== passwordRepeat) {
    return view.render('pages/register_user', { error: 'Die Passwörter sind nicht gleich.' })
  }

  const exists = await emailExists(email)
  if (exists) {
    return view.render('pages/register_user', { error: 'Diese E-Mail ist bereits registriert.' })
  }

  // OPTIONAL: Profilbild 
  let picturePath = null
  const image = request.file('profilePicture', { size: '2mb', extnames: ['jpg', 'jpeg', 'png'] })

  if (image) {
    if (!image.isValid) {
      return view.render('pages/register_user', { error: 'Das Bild ist ungültig (max. 2 MB, jpg oder png).' })
    }
    const fileName = Date.now() + '.' + image.extname
    await image.move('./public/images/', { name: fileName })
    picturePath = '/images/' + fileName
  }
  // Ende des optionalen Blocks

  const passwordHash = await hash.make(password)

  await db.table('users').insert({
    firstname: firstname,
    lastname: lastname,
    email: email,
    location: location,
    password: passwordHash,
    profile_picture: picturePath,
  })

  return response.redirect('/login')
})

   //Ende Registrierung für Interessenten

   //Registrierung für Tierheime
   
   router.get('/register/shelter', async ({ view }) => {
  return view.render('pages/register_shelter', { error: null })
})

router.post('/register/shelter', async ({ request, view, response }) => {
  const name = request.input('name')
  const email = request.input('email')
  const phone = request.input('phone')
  const address = request.input('address')
  const description = request.input('description')
  const password = request.input('password')
  const passwordRepeat = request.input('passwordRepeat')

  if (name === undefined || email === undefined || phone === undefined ||
      address === undefined || description === undefined ||
      password === undefined || passwordRepeat === undefined) {
    return view.render('pages/register_shelter', { error: 'Erwartete Felder fehlen.' })
  }

  if (name === null || email === null || phone === null ||
      address === null || description === null ||
      password === null || passwordRepeat === null) {
    return view.render('pages/register_shelter', { error: 'Bitte alle Pflichtfelder ausfüllen.' })
  }

  if (password.length < 8) {
    return view.render('pages/register_shelter', { error: 'Das Passwort braucht mindestens 8 Zeichen.' })
  }

  if (password !== passwordRepeat) {
    return view.render('pages/register_shelter', { error: 'Die Passwörter sind nicht gleich.' })
  }

  const exists = await emailExists(email)
  if (exists) {
    return view.render('pages/register_shelter', { error: 'Diese E-Mail ist bereits registriert.' })
  }

  const passwordHash = await hash.make(password)

  const result = await db.table('shelters').insert({
    name: name,
    email: email,
    phone_number: phone,
    address: address,
    description: description,
    password: passwordHash,
  })

  const shelterId = result[0]

  await db.table('verifications').insert({
    type: 'shelter',
    status: 'pending',
    submission_date: new Date(),
    shelter_id: shelterId,
  })

  return response.redirect('/login')
})

// Ende Registrierung für Tierheime


// Login, Logout, Dashboard
 router.get('/login', async ({ view }) => {
  return view.render('pages/login', { error: null })
})

router.post('/login', async ({ request, view, response, session }) => {
  const email = request.input('email')
  const password = request.input('password')

  if (email === undefined || password === undefined) {
    return view.render('pages/login', { error: 'Erwartete Felder fehlen.' })
  }

  if (email === null || password === null) {
    return view.render('pages/login', { error: 'Bitte E-Mail und Passwort eingeben.' })
  }

  const user = await db.from('users').where('email', email).first()
  if (user) {
    const passwordOk = await hash.verify(user.password, password)
    if (passwordOk) {
      session.put('accountId', user.id)
      session.put('accountName', user.firstname + ' ' + user.lastname)
      session.put('accountType', 'user')
      return response.redirect('/dashboard')
    }
  }

  const shelter = await db.from('shelters').where('email', email).first()
  if (shelter) {
    const passwordOk = await hash.verify(shelter.password, password)
    if (passwordOk) {
      session.put('accountId', shelter.id)
      session.put('accountName', shelter.name)
      session.put('accountType', 'shelter')
      return response.redirect('/dashboard')
    }
  }

  return view.render('pages/login', { error: 'E-Mail oder Passwort falsch.' })
})

router.post('/logout', async ({ session, response }) => {
  session.forget('accountId')
  session.forget('accountName')
  session.forget('accountType')
  return response.redirect('/login')
})

router.get('/dashboard', async ({ session, response, view }) => {
  if (!session.has('accountId')) {
    return response.redirect('/login')
  }

  const name = session.get('accountName')

  if (session.get('accountType') === 'shelter') {
    return view.render('pages/dashboard_shelter', { name: name })
  }

  return view.render('pages/dashboard_user', { name: name })
})
// Ende Login, Logout, Dashboard


// Ende Registrierungsroute