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
import db from '@adonisjs/lucid/services/db'



//Registrierungsroute
router.get('/', async () => {


}
)

router.post('/', async () => {

})

//Ende Registrierungsroute

//Userprofile
router.get('/userprofile', async ({ view }) => {
  return view.render('pages/userprofile')
})
//Ende Userprofile