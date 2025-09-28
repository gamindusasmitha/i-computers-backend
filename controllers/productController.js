import Product from "../models/product.js";
import { isAdmin } from "./userController.js";

export function createProduct(req, res) {
    if (!isAdmin(req)) {
        return res.status(403).json({
            message: "Forbidden"
        });
    }

    const product = new Product(req.body);

    product.save()
        .then(() => {
            return res.json({
                message: "Product created successfully"
            });
        })
        .catch((error) => {
            return res.status(500).json({
                message: "Error creating product",
                error: error.message
            });
        });
}

export function getAllProducts(req, res) {
    if (isAdmin(req)) {
        Product.find()
            .then((products) => {
                return res.json(products);
            })
            .catch((error) => {
                return res.status(500).json({
                    message: "Error fetching products",
                    error: error.message
                });
            });
    } else {
        Product.find({ isAvailable: true })
            .then((products) => {
                return res.json(products);
            })
            .catch((error) => {
                return res.status(500).json({
                    message: "Error fetching available products",
                    error: error.message
                });
            });
    }
}


export function deleteProduct(req,res){
    if (!isAdmin(req)){
        res.status(403).json({
            message : "Only admin can delete products"
        })
        return
    }

    const productID = req.params.productID

    Product.deleteOne({productID : productID}).then(
        ()=>{res.json({
            message : "Product deleted succesfully"
        })}
    )
}


export function updateProduct(req,res){
    if ( !isAdmin(req)){
        res.status(403).json({
            message : "Only admin can update products"
        })
        return
    }

    const productID = req.params.productID

    Product.updateOne({productID : productID}).then(
        ()=>{res.json({
            message:"Product updated succesfully"
        })
        }
    )
}

export function getProductByID(rreq,res){
    const productID = req.params.productID

    Product.findOne({ productID : productID}).then(
        (product)=>{
            if(product== null){
                res.status(404).json({
                    message : "Product not found"
                })
            }else{
                res.json(product)
            }
        }
    ).catch(
        (error)=>{
            res.status(500).json({
                message : "Error fetching product",
                error : error.message
            })
        }
    )

}



