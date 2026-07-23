import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import Company from "../models/Company.js";
import { generateAccessToken , generateRefreshToken } from "../utils/tokenUtils.js";

export const registerCompany = async (req, res) => {
  try {
    const { companyName, email, password } = req.body;

    if (!companyName || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const existingCompany = await Company.findOne({ email });

    if (existingCompany) {
      return res.status(409).json({
        success: false,
        message: "Company already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const company = await Company.create({
      name : companyName,
      email,
      passwordHash: hashedPassword,
    });

    const accessToken = generateAccessToken(company._id);
    const refreshToken = generateRefreshToken(company._id);

    company.refreshToken = refreshToken;
    await company.save();

    return res.status(201).json({
      success: true,
      message: "Company registered successfully",
      accessToken,
      refreshToken,
      company: {
        id: company._id,
        companyName: company.name,
        email: company.email,
      },
    });
  } catch (error) {
    console.error("Register Error:", error);

    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

export const loginCompany = async (req, res) => {
  try {
    const { email, password } = req.body;

    const company = await Company.findOne({ email });

    if (!company) {
      return res.status(401).json({
        success: false,
        message: "Invalid credentials",
      });
    }

    const isPasswordValid = await bcrypt.compare(
      password,
      company.passwordHash
    );

    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: "Invalid credentials",
      });
    }

    const accessToken = generateAccessToken(company._id);
    const refreshToken = generateRefreshToken(company._id);

    company.refreshToken = refreshToken;
    await company.save();

    return res.status(200).json({
      success: true,
      message: "Login successful",
      accessToken,
      refreshToken,
      company: {
        id: company._id,
        companyName: company.name,
        email: company.email,
      },
    });
  } catch (error) {
    console.error("Login Error:", error);

    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

export const refreshAccessToken = async (req, res) => {
  try {
    const { refreshToken } = req.body;

    if (!refreshToken) {
      return res.status(401).json({
        success: false,
        message: "Refresh token missing",
      });
    }

    const decoded = jwt.verify(
      refreshToken,
      process.env.JWT_REFRESH_SECRET
    );

    const company = await Company.findById(decoded.companyId);

    if (!company) {
      return res.status(404).json({
        success: false,
        message: "Company not found",
      });
    }

    if (company.refreshToken !== refreshToken) {
      return res.status(403).json({
        success: false,
        message: "Invalid refresh token",
      });
    }

    const newAccessToken = generateAccessToken(company._id);

    return res.status(200).json({
      success: true,
      accessToken: newAccessToken,
    });
  } catch (error) {
    console.error("Refresh Token Error:", error);

    return res.status(403).json({
      success: false,
      message: "Invalid or expired refresh token",
    });
  }
};

export const getProfile = async (req, res) => {
  try {
    const company = await Company.findById(
      req.company.companyId
    ).select("-password -refreshToken");

    if (!company) {
      return res.status(404).json({
        success: false,
        message: "Company not found",
      });
    }

    return res.status(200).json({
      success: true,
      company,
    });
  } catch (error) {
    console.error("Profile Error:", error);

    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};