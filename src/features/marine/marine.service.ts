import { marineRepository } from "./marine.repository";

const getMarineData = async () => {
  return await marineRepository.getMarineData();
};

const postMarineData = async (
  wave_direction: number,
  wave_height: number,
  wind_direction: number,
  wind_speed: number
) => {
  return await marineRepository.postMarineData(
    wave_direction,
    wave_height,
    wind_direction,
    wind_speed
  );
};

export const marineService = {
  getMarineData,
  postMarineData,
};
