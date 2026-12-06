import { Resource } from "../models/resource.model.js";
import { Collection } from "../models/collection.model.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const getDashboardStats = asyncHandler(async (req, res) => {
    const stats = await Resource.aggregate([
        {
            $match: {
                owner: req.user._id
            }
        },
        {
            $group: {
                _id: null,

                totalResources: {
                    $sum: 1
                },

                totalFavourites: {
                    $sum: {
                        $cond: [
                            { $eq: ["$favourite", true] },
                            1,
                            0
                        ]
                    }
                }
            }
        }
    ]);

    const totalCollections = await Collection.countDocuments({
        owner: req.user._id
    });

    return res.status(200).json({
        message: "Dashboard stats fetched successfully",
        totalResources: stats[0]?.totalResources || 0,
        totalFavourites: stats[0]?.totalFavourites || 0,
        totalCollections
    });
});

export { getDashboardStats };