const { ref } = require('joi');
const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const listingSchema = new Schema({
    title :{
        type:String,
        required :true
    } ,
    description :{
        type:String
    } ,
    image: {
        filename: String,
        url: {
            type: String,
            default:
                "https://plus.unsplash.com/premium_photo-1680339680335-7e3b8572fc00?q=80&w=1975&auto=format&fit=crop",

            set: (v) =>
                v === ""
                    ? "https://plus.unsplash.com/premium_photo-1680339680335-7e3b8572fc00?q=80&w=1975&auto=format&fit=crop"
                    : v
        }
    },
    price :{
        type:Number
    } ,
    location :{
        type:String
    } ,
    country :{
        type:String
    },
    reviews:[
        {
        type:Schema.Types.ObjectId,
        ref:"Review"
        }
    ],
    owner :{
        type : Schema.Types.ObjectId,
        ref: "User"
    },
    geometry: {
        type: {
            type: String, // Don't do `{ location: { type: String } }`
            enum: ['Point'], // 'location.type' must be 'Point'
            required: true
        },
        coordinates: {
            type: [Number],
            required: true
        }
    }
});

const Listing = mongoose.model("Listing",listingSchema);
module.exports = Listing;