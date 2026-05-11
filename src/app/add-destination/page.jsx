"use client";

import { useState } from "react";
import {
  FieldError,
  Input,
  Label,
  TextField,
  TextArea,
  Button,
  Card,
} from "@heroui/react";

import { motion } from "framer-motion";
import { Loader2, CheckCircle2 } from "lucide-react";
import { toast, Toaster } from "react-hot-toast";

const AddDestinationPage = () => {
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    const form = e.currentTarget;

    const formData = new FormData(form);

    const destination = Object.fromEntries(formData.entries());

    try {
      const res = await fetch("http://localhost:5000/destination", {
        method: "POST",
        headers: {
          "content-type": "application/json",
        },
        body: JSON.stringify(destination),
      });

      const data = await res.json();

      if (data.insertedId) {
        toast.success("Destination Added Successfully!");

        form.reset();
      }
    } catch (error) {
      console.log(error);

      toast.error("Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-5">
      <Toaster position="top-right" />

      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-5xl mx-auto"
      >
        <motion.h1
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="text-4xl font-bold text-center mb-10"
        >
          Add Destination
        </motion.h1>

        <Card className="p-8 bg-zinc-900 border border-zinc-800 shadow-2xl">
          <form onSubmit={onSubmit} className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              
              {/* Destination Name */}
              <div className="md:col-span-2">
                <TextField name="destinationName" isRequired>
                  <Label  className="text-white text-xl pb-2">Destination Name</Label>
                  <Input className={'bg-gray-400'} placeholder="Enter Your Choses" />
                  <FieldError />
                </TextField>
              </div>

              {/* Country */}
              <TextField name="country" isRequired>
                <Label className="text-white text-xl pb-2">Country</Label>
                <Input placeholder="Indonesia" />
                <FieldError />
              </TextField>

              {/* Category */}
              <div className="space-y-2">
                <label  className="text-white text-xl">
                  Category
                </label>

                <select
                  name="category"
                  className="w-full border border-zinc-700 rounded-xl p-3 bg-black text-white"
                  required
                >
                  <option value="">Select Category</option>
                  <option value="Beach">Beach</option>
                  <option value="Mountain">Mountain</option>
                  <option value="City">City</option>
                  <option value="Adventure">Adventure</option>
                  <option value="Luxury">Luxury</option>
                  <option value="Cultural">Cultural</option>
                </select>
              </div>

              {/* Price */}
              <TextField name="price" isRequired>
                <Label className="text-white text-xl pb-2">Price</Label>
                <Input type="number" placeholder="2000" />
                <FieldError />
              </TextField>

              {/* Duration */}
              <TextField name="duration" isRequired>
                <Label className="text-white text-xl pb-2">Duration</Label>
                <Input placeholder="7 Days / 6 Nights" />
                <FieldError />
              </TextField>

              {/* Departure Date */}
              <TextField name="departureDate" isRequired>
                <Label className="text-white text-xl pb-2">Departure Date</Label>
                <Input type="date" />
                <FieldError />
              </TextField>

              {/* Image URL */}
              <div className="md:col-span-2">
                <TextField name="imageUrl" isRequired>
                  <Label className="text-white text-xl pb-2">Image URL</Label>
                  <Input
                    type="url"
                    placeholder="https://example.com/image.jpg"
                  />
                  <FieldError />
                </TextField>
              </div>

              {/* Description */}
              <div className="md:col-span-2">
                <TextField name="description" isRequired>
                  <Label className="text-white text-xl pb-2">Description</Label>
                  <TextArea placeholder="Describe the place..." />
                  <FieldError />
                </TextField>
              </div>
            </div>

            {/* Submit Button */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.96 }}
            >
              <Button
                type="submit"
                disabled={loading}
                className="w-full bg-cyan-500 text-white text-lg font-semibold h-14"
              >
                {loading ? (
                  <div className="flex items-center gap-2">
                    <Loader2 className="animate-spin w-5 h-5" />
                    Adding...
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5" />
                    Add Destination
                  </div>
                )}
              </Button>
            </motion.div>
          </form>
        </Card>
      </motion.div>
    </div>
  );
};

export default AddDestinationPage;