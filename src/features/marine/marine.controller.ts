import { NextFunction, Request, Response } from "express";
import { APIResponse } from "../../model/response";
import { marineService } from "./marine.service";

const getMarineData = async (
  req: Request,
  res: Response<APIResponse>,
  next: NextFunction
) => {
  try {
    const data = await marineService.getMarineData();

    return res.status(200).json({
      message: "Marine data fetched successfully",
      status: "success",
      data,
    });
  } catch (err) {
    next(err);
  }
};

const postMarineData = async (
  req: Request,
  res: Response<APIResponse>,
  next: NextFunction
) => {
  try {
    const { wave_direction, wave_height, wind_direction, wind_speed } =
      req.body;

    const data = await marineService.postMarineData(
      wave_direction,
      wave_height,
      wind_direction,
      wind_speed
    );

    return res.status(201).json({
      message: "Marine data posted successfully",
      status: "success",
    });
  } catch (err) {
    next(err);
  }
};

const marineController = {
  getMarineData,
  postMarineData
};

export default marineController;
