import { prisma } from "../../database/prisma";

const getMarineData = async () => {
  const data = await prisma.marine_environment_data.findMany();

  if (data.length === 0) {
    return "No marine data available";
  }

  return data;
};

const postMarineData = async (
  wave_direction: number,
  wave_height: number,
  wind_direction: number,
  wind_speed: number
) => {
  const result = await prisma.marine_environment_data.create({
    data: {
      wave_height,
      wind_direction,
      wind_speed,
      wave_direction,
    },
  });

  return result;
};

export const marineRepository = {
  getMarineData,
  postMarineData,
};
