import Item from "../models/Item.js"; // Note: Model file is still Product.js, but we use 'Item' alias

const getAllItems = async (req, res) => {
    try {
        const items = await Item.find();
        res.status(200).json({ items });
    } catch (error) {
        res.status(500).json({ message: "Internal Server Error !!" });
        console.log(error);
    }
};

const getItem = async (req, res) => {
    const { id } = req.params;
    try {
        const item = await Item.findById(id);
        res.status(200).json({ item });
    } catch (error) {
        res.status(500).json({ message: "Internal Server Error !!" });
        console.log(error);
    }
};

const addItem = async (req, res) => {
    // Extract ItemSchema variables from the request body
    const {
        itemName, alias, printName, groupName, unit, altUnit, description, 
        taxSetting, openingStockQty, openingStockValue, purchasePrice, saleProfit, 
        salePrice, mrpPrice, saleDiscount, purchaseDiscount, minSalePrice, hsnCode, 
        barcode, stockable, godown, loyaltyPoints, refAmn, refAmntIndia, 
        forLensProduct, typeOfsupply, location, boxNo
    } = req.body;

    // Basic validation for a required field (itemName is required and unique in your schema)
    if (!itemName) {
        return res.status(400).json({ message: "Item Name is required" });
    }

    try {
        // 1. Check if an item with the same itemName already exists (since it's unique)
        const existingItem = await Item.findOne({ itemName });
        if (existingItem) {
            return res.status(400).json({ message: "Item with this Item Name already exists" });
        }

        // 2. Create a new Item instance using the Item model
        const newItem = new Item({
            itemName, alias, printName, groupName, unit, altUnit, description, 
            taxSetting, openingStockQty, openingStockValue, purchasePrice, saleProfit, 
            salePrice, mrpPrice, saleDiscount, purchaseDiscount, minSalePrice, hsnCode, 
            barcode, stockable, godown, loyaltyPoints, refAmn, refAmntIndia, 
            forLensProduct, typeOfsupply, location, boxNo
        });

        // 3. Save the new item to the database
        await newItem.save();

        // 4. Send a success response
        res.status(201).json({ message: "Item added successfully", item: newItem });

    } catch (error) {
        // Handle server/database errors
        res.status(500).json({ message: "Internal Server Error !!" });
        console.error(error);
    }
};

const updateItem = async (req, res) => {
    const { id } = req.params;

    // 1. Extract only the fields that are allowed to be updated
    const {
        itemName, alias, printName, groupName, unit, altUnit, description,
        taxSetting, openingStockQty, openingStockValue, purchasePrice, saleProfit,
        salePrice, mrpPrice, saleDiscount, purchaseDiscount, minSalePrice, hsnCode,
        barcode, stockable, godown, loyaltyPoints, refAmn, refAmntIndia,
        forLensProduct, typeOfsupply, location, boxNo
    } = req.body;

    // 2. Basic validation – at least one field must be sent
    if (Object.keys(req.body).length === 0) {
        return res.status(400).json({ message: "No data provided for update" });
    }

    try {
        // 3. Find the item first (to check existence & unique itemName)
        const item = await Item.findById(id);
        if (!item) {
            return res.status(404).json({ message: "Item not found" });
        }

        // 4. If itemName is being changed, enforce uniqueness
        if (itemName && itemName !== item.itemName) {
            const existing = await Item.findOne({ itemName });
            if (existing) {
                return res
                    .status(400)
                    .json({ message: "Another item with this Item Name already exists" });
            }
        }

        // 5. Build the update object – only include fields that were sent
        const updates = {};
        if (itemName) updates.itemName = itemName;
        if (alias !== undefined) updates.alias = alias;
        if (printName !== undefined) updates.printName = printName;
        if (groupName !== undefined) updates.groupName = groupName;
        if (unit !== undefined) updates.unit = unit;
        if (altUnit !== undefined) updates.altUnit = altUnit;
        if (description !== undefined) updates.description = description;
        if (taxSetting !== undefined) updates.taxSetting = taxSetting;
        if (openingStockQty !== undefined) updates.openingStockQty = openingStockQty;
        if (openingStockValue !== undefined) updates.openingStockValue = openingStockValue;
        if (purchasePrice !== undefined) updates.purchasePrice = purchasePrice;
        if (saleProfit !== undefined) updates.saleProfit = saleProfit;
        if (salePrice !== undefined) updates.salePrice = salePrice;
        if (mrpPrice !== undefined) updates.mrpPrice = mrpPrice;
        if (saleDiscount !== undefined) updates.saleDiscount = saleDiscount;
        if (purchaseDiscount !== undefined) updates.purchaseDiscount = purchaseDiscount;
        if (minSalePrice !== undefined) updates.minSalePrice = minSalePrice;
        if (hsnCode !== undefined) updates.hsnCode = hsnCode;
        if (barcode !== undefined) updates.barcode = barcode;
        if (stockable !== undefined) updates.stockable = stockable;
        if (godown !== undefined) updates.godown = godown;
        if (loyaltyPoints !== undefined) updates.loyaltyPoints = loyaltyPoints;
        if (refAmn !== undefined) updates.refAmn = refAmn;
        if (refAmntIndia !== undefined) updates.refAmntIndia = refAmntIndia;
        if (forLensProduct !== undefined) updates.forLensProduct = forLensProduct;
        if (typeOfsupply !== undefined) updates.typeOfsupply = typeOfsupply;
        if (location !== undefined) updates.location = location;
        if (boxNo !== undefined) updates.boxNo = boxNo;

        // 6. Perform the update
        const updatedItem = await Item.findByIdAndUpdate(
            id,
            { $set: updates },
            { new: true, runValidators: true }
        );

        // 7. Respond
        res.status(200).json({ message: "Item updated successfully", item: updatedItem });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal Server Error !!" });
    }
};

/* -------------------------------------------------
   DELETE ITEM (DELETE /api/items/:id)
   ------------------------------------------------- */
const deleteItem = async (req, res) => {
    const { id } = req.params;

    try {
        const item = await Item.findById(id);
        if (!item) {
            return res.status(404).json({ message: "Item not found" });
        }

        await Item.deleteOne({ _id: id });

        res.status(200).json({ message: "Item deleted successfully" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal Server Error !!" });
    }
};

/* -------------------------------------------------
   EXPORT ALL CONTROLLERS
   ------------------------------------------------- */
export {
    addItem,
    getItem,
    getAllItems,
    updateItem,
    deleteItem,
};