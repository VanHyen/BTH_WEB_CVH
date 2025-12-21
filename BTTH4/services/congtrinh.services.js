import { congtrinhRepository } from "../repositories/congtrinh.repository.js";
import { CongtrinhDTO } from "../dtos/congtrinhs/congtrinh.dto.js";
import { logger } from "../config/logger.js";

export const congtrinhServices = {
  getAllCongtrinh: async () => {
    logger.info("Service: Getting all Congtrinhs");
    const congtrinhs = await congtrinhRepository.getAll();
    return congtrinhs.map((u) => new CongtrinhDTO(u));
  },
  
  getCongtrinhByMaCT: async (MaCT) => {
    logger.info(`Service: Getting Congtrinh by MaCT ${MaCT}`);
    const congtrinh = await congtrinhRepository.getByMaCT(MaCT);
    if (!congtrinh) {
      logger.warn(`Service Warning: Congtrinh ${MaCT} not found`);
      throw new Error("Congtrinh not found");
    }
    return new CongtrinhDTO(congtrinh);
  },
  
  getCongtrinhByTenCT: async (TenCT) => {
    logger.info(`Service: Getting Congtrinh by TenCT ${TenCT}`);
    const congtrinhs = await congtrinhRepository.getByTenCT(TenCT);
    if (!congtrinhs || congtrinhs.length === 0) {
      logger.warn(`Service Warning: Congtrinh with name ${TenCT} not found`);
      throw new Error("Congtrinh not found");
    }
    return congtrinhs.map((u) => new CongtrinhDTO(u));
  },
  
  getCongtrinhByNamKC: async (nam) => {
    logger.info(`Service: Getting Congtrinh by nam ${nam}`);
    const congtrinhs = await congtrinhRepository.getByNgayKCNam(nam);
    if(!congtrinhs || congtrinhs.length === 0){
      logger.warn(`Service Warning: Congtrinh with nam ${nam} not found`);
      throw new Error("Congtrinh not found");
    }
    return congtrinhs.map((u) => new CongtrinhDTO(u));
  }
};