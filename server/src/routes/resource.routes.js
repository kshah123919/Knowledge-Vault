  import { Router } from "express";
  import { verifyJWT } from "../middleware/auth.middleware.js";
import { createResource } from "../controllers/resource.controller.js";
import upload from "../middleware/multer.middleware.js";
import { getAllResources,
getResourceById,
updateResource,
deleteResource,
searchResources,
filterResources,
favouriteResource,
getAllfavouriteResource
 } from "../controllers/resource.controller.js";

const router = Router();

router.post(
  "/",
  verifyJWT,
  (req, res, next) => {
    console.log("RESOURCE UPLOAD ROUTE HIT");
    next();
  },
  upload.single("file"),
  createResource
);
router.get("/",verifyJWT, getAllResources);
router.get("/search",verifyJWT,searchResources) //Note:I wrote this before because Specific routes should come before dynamic routes like /:id
router.get("/filter",verifyJWT,filterResources) //Note:I wrote this before because Specific routes should come before dynamic routes like /:id
router.get("/favourites",verifyJWT,getAllfavouriteResource)
router.get("/:id",verifyJWT,getResourceById)
router.patch("/:id",verifyJWT,updateResource);
router.delete("/:id",verifyJWT,deleteResource);
router.patch("/:id/favourite",verifyJWT,favouriteResource);



export default router;