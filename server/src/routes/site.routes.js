import express from 'express'
import userController from '../controllers/user.controller.js'
import { upload } from '../middleware/multer.middleware.js'
import recipeController from '../controllers/recipe.controller.js'
const router = express.Router()

router.post('/user', upload().none(), userController.createUser)
router.post('/auth/user', userController.handleAuthUser)
router.post('/auth/google', userController.handleGoogleLogin)
router.route('/user/:id')
    .get(userController.findOne)
    .put(userController.updateCategory)
    .delete(userController.deleteCategory)

router.get('/recipes', recipeController.getRecipes)
router.put('/remove/recipe/image/:id/:userId', recipeController.removeRecipeImage)
router.post('/add/recipe/:userId', upload('recipe').array('images'), recipeController.createRecipe)
router.route('/recipe/:id/:userId')
    .put(upload('recipe').array('images'), recipeController.editRecipe)
    .get(recipeController.getRecipe)
    .delete(recipeController.removeRecipe)

export default router