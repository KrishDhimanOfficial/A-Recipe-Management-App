import express from 'express'
import categoryController from '../controllers/category.controller.js'
import authController from '../controllers/auth.controller.js'
import userController from '../controllers/user.controller.js'
import { isAuthenticated } from '../middleware/auth.middleware.js'
import { upload } from '../middleware/multer.middleware.js'
import recipeController from '../controllers/recipe.controller.js'
import dashboardController from '../controllers/dashboard.controller.js'
const router = express.Router()

router.route('/login')
    .get((req, res) => res.render('login', { layout: false, title: 'Login' }))
    .post(authController.handleLogin)

router.get('/', isAuthenticated, (req, res) => res.status(200).render('dashboard', { title: 'Dashboard', admin: req.user }))

router.get('/admin/profile', isAuthenticated, dashboardController.renderAdminProfile)
router.post('/api/update/profile', upload('admin').single('profile'), dashboardController.updateAdminProfile)

router.get('/category', isAuthenticated, categoryController.renderCategories)
router.get('/api/categories', categoryController.getCategories)

router.get('/add/category', isAuthenticated, categoryController.renderAddCategory)
router.get('/category/:id', isAuthenticated, categoryController.renderUpdateCategory)

router.post('/api/category', upload().none(), categoryController.createCategory)
router.route('/api/category/:id')
    .put(upload().none(), categoryController.updateCategory)
    .delete(categoryController.deleteCategory)

router.get('/api/recipes/data', recipeController.getJsonRecipesData)
router.get('/recipes', isAuthenticated, recipeController.renderRecipes)
router.get('/recipes/:id', isAuthenticated, recipeController.renderViewRecipe)

router.get('/api/users/data', userController.getJsonUsersData)
router.get('/users', isAuthenticated, userController.renderUsers)
router.get('/users/:id', isAuthenticated, userController.renderViewUser)

router.get('/site-setting', isAuthenticated, dashboardController.renderSiteSetting)
router.post('/api/site-setting', upload('site').single('logo'), dashboardController.updateSiteSetting)

router.get('/not-found', isAuthenticated, (req, res) => res.status(404).render('partials/404'))
router.use(/(.*)/, isAuthenticated, (req, res) => res.status(404).render('partials/404'))

export default router