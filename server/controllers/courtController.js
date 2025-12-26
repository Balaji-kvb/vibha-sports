import Court from "../models/Courts.js";

export const getAllCourts = async (req, res) => {
    try {
      const courts = await Court.find(); 
      res.status(200).json(courts);
    } catch (err) {
      console.error("Error fetching courts:", err);
      res.status(500).json({ message: "Failed to fetch court data" });
    }
  };

export const updateCourtPrice = async (req, res) => {
    try {
      const { id } = req.params;
      const { pricePerHour } = req.body;
  
      const updatedCourt = await Court.findByIdAndUpdate(
        id,
        { pricePerHour },
        { new: true }
      );
  
      if (!updatedCourt) {
        return res.status(404).json({ message: 'Court not found' });
      }
  
      res.json(updatedCourt);
    } catch (err) {
      res.status(500).json({ message: 'Failed to update price' });
    }
  };
  

