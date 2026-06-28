import bcrypt from "bcryptjs";
import { createPatientInput } from "./user.interface";
import config from "../../../config";
import { prisma } from "../../shared/prisma";

const createPatient = async (payload: createPatientInput) => {
  const hashedPassword = await bcrypt.hash(
    payload.password,
    Number(config.bcrypt_salt_round),
  );

  const result = await prisma.$transaction(async (tx) => {
    await tx.user.create({
      data: {
        email: payload.email,
        password: hashedPassword,
      },
    });

    return await tx.patient.create({
      data: {
        name: payload.name,
        email: payload.email,
      },
    });
  });

  return result;
};

export const UserService = {
  createPatient,
};
