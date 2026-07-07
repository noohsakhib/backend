import doctorModel from "../models/doctorModel.js";

// API to list all doctors for frontend
const doctorList = async (req, res) => {
  try {
    const doctors = await doctorModel.find({}).select("-password");
    return res.json({ success: true, doctors });
  } catch (error) {
    console.error(error);
    return res.json({ success: false, message: error.message });
  }
};

export { doctorList };
