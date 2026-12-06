 import { Router } from "express";
  import { verifyJWT } from "../middleware/auth.middleware.js";
  import { createCollection,
    getAllCollections,
    getCollectionById ,
    updateCollection,
    deleteCollection,
    addResourceToCollection,
    deleteResourceFromCollection
   } from "../controllers/collection.controller.js";
const router=Router();
router.post("/",verifyJWT,createCollection);
router.get("/",verifyJWT,getAllCollections)
router.get("/:id",verifyJWT,getCollectionById)
router.patch("/:id",verifyJWT,updateCollection)
router.delete("/:id",verifyJWT,deleteCollection)
router.post(
  "/:collectionId/resources/:resourceId",
  verifyJWT,
  addResourceToCollection
)
router.delete(
  "/:collectionId/resources/:resourceId",
  verifyJWT,
  deleteResourceFromCollection
)


export default router;