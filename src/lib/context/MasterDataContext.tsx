"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";

// --- Base Entity Types ---

export type Department = { id: string; name: string; description: string; status: string };
export type User = { id: string; fullName: string; username: string; department: string; status: string; roles: string[]; };
export type Mold = { id: string; name: string; model: string; description: string; status: string };
export type Operation = { id: string; name: string; description: string; status: string };
export type OperationContent = { id: string; name: string; targetDays: string; department: string; description: string; status: string };
export type MachineType = { id: string; name: string; description: string; status: string };
export type Machine = { id: string; name: string; manufacturer: string; manufacturingCode: string; managementCode: string; machineNumber: string; serialNumber: string; assetNumber: string; factoryEntryDate: string; inspectionDate: string; startDateOfUse: string; placeOfUse: string; machineType: string; status: string };

// --- Part 2 & 3 Entity Types ---
export type Template = { id: string; name: string; operationId: string; operationContentIds: string[]; department: string; description: string; status: string };
export type PurchaseOrder = { id: string; poNumber: string; receiptDate: string; customer: string; deliveryRequestDate: string; dateOfFulfillment: string; moldIds: string[]; priority: string; description: string; };
export type Schedule = { id: string; operationId: string; contentId: string; quantity: number; machineTypeId: string; machineId: string; startDate: string; targetDays: number; deadline: string; departmentId: string; userId: string; status: string; };

// --- Part 5 Entity Types ---
export type ErrorMaster = { id: string; code: string; group: string; name: string; description: string; };
export type ErrorLog = { id: string; machineId: string; timestamp: string; errorId: string; reason: string; detail: string; };
export type MaintenanceCheck = { id: string; name: string; description: string; };
export type MaintenanceLog = { id: string; timestamp: string; checkId: string; machineId: string; criteriaAssessment: string; checkingMethod: string; result: string; note: string; };

// --- Context State Type ---
type MasterDataContextType = {
  departments: Department[]; setDepartments: React.Dispatch<React.SetStateAction<Department[]>>;
  users: User[]; setUsers: React.Dispatch<React.SetStateAction<User[]>>;
  molds: Mold[]; setMolds: React.Dispatch<React.SetStateAction<Mold[]>>;
  operations: Operation[]; setOperations: React.Dispatch<React.SetStateAction<Operation[]>>;
  opContents: OperationContent[]; setOpContents: React.Dispatch<React.SetStateAction<OperationContent[]>>;
  machineTypes: MachineType[]; setMachineTypes: React.Dispatch<React.SetStateAction<MachineType[]>>;
  machines: Machine[]; setMachines: React.Dispatch<React.SetStateAction<Machine[]>>;
  templates: Template[]; setTemplates: React.Dispatch<React.SetStateAction<Template[]>>;
  purchaseOrders: PurchaseOrder[]; setPurchaseOrders: React.Dispatch<React.SetStateAction<PurchaseOrder[]>>;
  schedules: Schedule[]; setSchedules: React.Dispatch<React.SetStateAction<Schedule[]>>;
  errorMasters: ErrorMaster[]; setErrorMasters: React.Dispatch<React.SetStateAction<ErrorMaster[]>>;
  errorLogs: ErrorLog[]; setErrorLogs: React.Dispatch<React.SetStateAction<ErrorLog[]>>;
  maintenanceChecks: MaintenanceCheck[]; setMaintenanceChecks: React.Dispatch<React.SetStateAction<MaintenanceCheck[]>>;
  maintenanceLogs: MaintenanceLog[]; setMaintenanceLogs: React.Dispatch<React.SetStateAction<MaintenanceLog[]>>;
};

const MasterDataContext = createContext<MasterDataContextType | undefined>(undefined);

export const useMasterData = () => {
  const context = useContext(MasterDataContext);
  if (!context) throw new Error("useMasterData must be used within a MasterDataProvider");
  return context;
};

// --- Mock Initial Data ---
const initialDepartments: Department[] = [
  { id: "1", name: "Design", description: "Mold design department", status: "Active" },
  { id: "2", name: "CAM", description: "CAM programming department", status: "Active" },
  { id: "3", name: "CNC", description: "CNC machining department", status: "Active" },
  { id: "4", name: "EDM", description: "EDM machining department", status: "Active" },
  { id: "5", name: "QA/QC", description: "Quality control department", status: "Active" },
];

const initaltemplates: Template[] = [
  {
    id: "1",
    name: "Standard Automotive Mold Process",
    operationId: "1",
    operationContentIds: ["1", "2", "3", "6"],
    department: "CNC",
    description: "Standard workflow for automotive mold production",
    status: "Active",
  },
  {
    id: "2",
    name: "EDM Precision Process",
    operationId: "3",
    operationContentIds: ["4", "5", "6"],
    department: "EDM",
    description: "Precision EDM machining workflow",
    status: "Active",
  },
  {
    id: "3",
    name: "Medical Mold Manufacturing",
    operationId: "2",
    operationContentIds: ["1", "2", "3", "7"],
    department: "CNC",
    description: "Medical mold core machining process",
    status: "Active",
  },
  {
    id: "4",
    name: "Phone Case Mold Process",
    operationId: "1",
    operationContentIds: ["1", "2", "3"],
    department: "CNC",
    description: "Phone case mold cavity machining",
    status: "Active",
  },
  {
    id: "5",
    name: "High Precision Wire Cut Process",
    operationId: "3",
    operationContentIds: ["5", "6"],
    department: "Wire Cutting",
    description: "Wire cutting precision workflow",
    status: "Inactive",
  },
  {
    id: "6",
    name: "Assembly & Final Inspection",
    operationId: "4",
    operationContentIds: ["8", "9"],
    department: "Assembly",
    description: "Final mold assembly and QA inspection",
    status: "Active",
  },
  {
    id: "7",
    name: "Large Mold Roughing Process",
    operationId: "1",
    operationContentIds: ["1", "7"],
    department: "CNC",
    description: "Heavy rough machining for large molds",
    status: "Active",
  },
  {
    id: "8",
    name: "EDM Repair Workflow",
    operationId: "3",
    operationContentIds: ["4", "6"],
    department: "EDM",
    description: "Repair and finishing process using EDM",
    status: "Draft",
  },
]
const initalPurchaseOrders: PurchaseOrder[] = [
  {
    id: "1",
    poNumber: "PO-2026-001",
    receiptDate: "2026-05-01",
    customer: "Toyota Vietnam",
    deliveryRequestDate: "2026-06-15",
    dateOfFulfillment: "2026-06-10",
    moldIds: ["1", "2"],
    priority: "High",
    description: "Automotive connector mold order for mass production",
  },
  {
    id: "2",
    poNumber: "PO-2026-002",
    receiptDate: "2026-05-05",
    customer: "Samsung Vietnam",
    deliveryRequestDate: "2026-06-25",
    dateOfFulfillment: "2026-06-20",
    moldIds: ["2"],
    priority: "Medium",
    description: "Phone case injection mold order",
  },
  {
    id: "3",
    poNumber: "PO-2026-003",
    receiptDate: "2026-05-10",
    customer: "Panasonic Vietnam",
    deliveryRequestDate: "2026-07-01",
    dateOfFulfillment: "2026-06-28",
    moldIds: ["3"],
    priority: "Low",
    description: "Medical equipment housing mold manufacturing",
  },
  {
    id: "4",
    poNumber: "PO-2026-004",
    receiptDate: "2026-05-12",
    customer: "VinFast",
    deliveryRequestDate: "2026-06-30",
    dateOfFulfillment: "2026-06-25",
    moldIds: ["1", "4"],
    priority: "High",
    description: "Large automotive mold production order",
  },
  {
    id: "5",
    poNumber: "PO-2026-005",
    receiptDate: "2026-05-15",
    customer: "Canon Vietnam",
    deliveryRequestDate: "2026-07-10",
    dateOfFulfillment: "2026-07-05",
    moldIds: ["5"],
    priority: "Medium",
    description: "Precision plastic mold for camera accessories",
  },
  {
    id: "6",
    poNumber: "PO-2026-006",
    receiptDate: "2026-05-18",
    customer: "LG Electronics",
    deliveryRequestDate: "2026-07-15",
    dateOfFulfillment: "2026-07-10",
    moldIds: ["2", "3"],
    priority: "Medium",
    description: "Consumer electronics mold package",
  },
  {
    id: "7",
    poNumber: "PO-2026-007",
    receiptDate: "2026-05-20",
    customer: "Honda Vietnam",
    deliveryRequestDate: "2026-06-20",
    dateOfFulfillment: "2026-06-18",
    moldIds: ["1"],
    priority: "Critical",
    description: "Urgent automotive mold maintenance replacement",
  },
  {
    id: "8",
    poNumber: "PO-2026-008",
    receiptDate: "2026-05-22",
    customer: "Foxconn",
    deliveryRequestDate: "2026-07-25",
    dateOfFulfillment: "2026-07-20",
    moldIds: ["4", "5"],
    priority: "Low",
    description: "Multi-component mold manufacturing order",
  },
];
const initialUsers: User[] = [
  { id: "1", fullName: "John Doe", username: "jdoe", department: "CNC", status: "Active", roles: ["Operator"] },
];
const initialMolds: Mold[] = [
  { id: "1", name: "Automotive Connector Mold", model: "ACM-001", description: "Automotive connector mold", status: "Active" },
  { id: "2", name: "Phone Case Mold", model: "PCM-002", description: "Phone case injection mold", status: "Active" },
  { id: "3", name: "Medical Housing Mold", model: "MHM-003", description: "Medical housing mold", status: "Inactive" },
];
const initialOperations: Operation[] = [
  { id: "1", name: "Cavity Machining", description: "Cavity machining process", status: "Active" },
  { id: "2", name: "Core Machining", description: "Core machining process", status: "Active" },
  { id: "3", name: "EDM Finishing", description: "EDM finishing process", status: "Active" },
  { id: "4", name: "Assembly", description: "Final mold assembly", status: "Active" },
];
const initialOperationContents: OperationContent[] = [
  { id: "1", name: "Rough Milling", targetDays: "2", department: "CNC", description: "Initial material removal", status: "Active" },
  { id: "2", name: "Semi Finish Milling", targetDays: "1", department: "CNC", description: "Semi precision machining", status: "Active" },
  { id: "3", name: "Finish Milling", targetDays: "2", department: "CNC", description: "Final precision machining", status: "Active" },
  { id: "4", name: "EDM Burning", targetDays: "3", department: "EDM", description: "EDM spark process", status: "Active" },
  { id: "5", name: "Wire Cut Precision", targetDays: "1", department: "Wire Cutting", description: "Precision wire cutting", status: "Active" },
  { id: "6", name: "Inspection", targetDays: "1", department: "QA/QC", description: "Final quality inspection", status: "Active" },
];
const initialMachineTypes: MachineType[] = [
  { id: "1", name: "3-Axis CNC Milling", description: "Standard CNC milling machine", status: "Active" },
  { id: "2", name: "5-Axis CNC Milling", description: "Advanced CNC milling machine", status: "Active" },
  { id: "3", name: "EDM Machine", description: "Electrical discharge machine", status: "Active" },
];
const initialMachines: Machine[] = [
  {
    id: "1",
    name: "CNC-OKUMA-01",
    manufacturer: "OKUMA",
    manufacturingCode: "OKM-2024-A",
    managementCode: "00",
    machineNumber: "MC-001",
    serialNumber: "SN-CNC-0001",
    assetNumber: "ASSET-0001",
    factoryEntryDate: "2024-01-10",
    inspectionDate: "2025-01-05",
    startDateOfUse: "2024-02-01",
    placeOfUse: "Factory A",
    machineType: "5-Axis CNC Milling",
    status: "Running",
  },
  {
    id: "2",
    name: "CNC-MAKINO-02",
    manufacturer: "MAKINO",
    manufacturingCode: "MKN-2024-B",
    managementCode: "00",
    machineNumber: "MC-002",
    serialNumber: "SN-CNC-0002",
    assetNumber: "ASSET-0002",
    factoryEntryDate: "2024-02-15",
    inspectionDate: "2025-02-01",
    startDateOfUse: "2024-03-01",
    placeOfUse: "Factory A",
    machineType: "3-Axis CNC Milling",
    status: "Idle",
  },
  {
    id: "3",
    name: "EDM-SODICK-01",
    manufacturer: "SODICK",
    manufacturingCode: "SDK-EDM-01",
    managementCode: "00",
    machineNumber: "EDM-001",
    serialNumber: "SN-EDM-0001",
    assetNumber: "ASSET-EDM-001",
    factoryEntryDate: "2024-03-01",
    inspectionDate: "2025-03-01",
    startDateOfUse: "2024-03-10",
    placeOfUse: "Factory B",
    machineType: "EDM Machine",
    status: "Maintenance",
  },
  {
    id: "4",
    name: "WIRE-MITSUBISHI-01",
    manufacturer: "Mitsubishi",
    manufacturingCode: "MTS-WC-01",
    managementCode: "00",
    machineNumber: "WC-001",
    serialNumber: "SN-WC-0001",
    assetNumber: "ASSET-WC-001",
    factoryEntryDate: "2024-04-12",
    inspectionDate: "2025-04-01",
    startDateOfUse: "2024-04-20",
    placeOfUse: "Factory B",
    machineType: "Wire Cutting Machine",
    status: "Running",
  },
  {
    id: "5",
    name: "GRIND-OKAMOTO-01",
    manufacturer: "Okamoto",
    manufacturingCode: "OKA-GR-01",
    managementCode: "00",
    machineNumber: "SG-001",
    serialNumber: "SN-SG-0001",
    assetNumber: "ASSET-SG-001",
    factoryEntryDate: "2024-05-05",
    inspectionDate: "2025-05-01",
    startDateOfUse: "2024-05-15",
    placeOfUse: "Factory C",
    machineType: "Surface Grinding Machine",
    status: "Running",
  },
  {
    id: "6",
    name: "CNC-DMG-05AX-01",
    manufacturer: "DMG MORI",
    manufacturingCode: "DMG-5X-01",
    managementCode: "00",
    machineNumber: "MC-005",
    serialNumber: "SN-DMG-0001",
    assetNumber: "ASSET-DMG-001",
    factoryEntryDate: "2024-06-01",
    inspectionDate: "2025-06-01",
    startDateOfUse: "2024-06-10",
    placeOfUse: "Factory A",
    machineType: "5-Axis CNC Milling",
    status: "Running",
  },
  {
    id: "7",
    name: "EDM-MAKINO-02",
    manufacturer: "MAKINO",
    manufacturingCode: "MKN-EDM-02",
    managementCode: "00",
    machineNumber: "EDM-002",
    serialNumber: "SN-EDM-0002",
    assetNumber: "ASSET-EDM-002",
    factoryEntryDate: "2024-07-15",
    inspectionDate: "2025-07-01",
    startDateOfUse: "2024-07-20",
    placeOfUse: "Factory B",
    machineType: "EDM Machine",
    status: "Offline",
  },
  {
    id: "8",
    name: "CNC-HASS-03",
    manufacturer: "HAAS",
    manufacturingCode: "HAS-CNC-03",
    managementCode: "00",
    machineNumber: "MC-003",
    serialNumber: "SN-CNC-0003",
    assetNumber: "ASSET-CNC-003",
    factoryEntryDate: "2024-08-10",
    inspectionDate: "2025-08-01",
    startDateOfUse: "2024-08-20",
    placeOfUse: "Factory C",
    machineType: "3-Axis CNC Milling",
    status: "Running",
  },

];
const initialErrorMasters: ErrorMaster[] = [
  { id: "1", code: "E-001", group: "Spindle", name: "Spindle Overload", description: "Spindle load exceeded 120%" },
  { id: "2", code: "E-002", group: "Coolant", name: "Coolant Pressure Low", description: "Pressure below 2 bar" },
];
const initialMaintenanceChecks: MaintenanceCheck[] = [
  { id: "1", name: "Daily Spindle Lubrication", description: "Check and fill spindle lubrication oil." },
];

export const MasterDataProvider = ({ children }: { children: ReactNode }) => {
  const [departments, setDepartments] = useState<Department[]>(initialDepartments);
  const [users, setUsers] = useState<User[]>(initialUsers);
  const [molds, setMolds] = useState<Mold[]>(initialMolds);
  const [operations, setOperations] = useState<Operation[]>(initialOperations);
  const [opContents, setOpContents] = useState<OperationContent[]>(initialOperationContents);
  const [machineTypes, setMachineTypes] = useState<MachineType[]>(initialMachineTypes);
  const [machines, setMachines] = useState<Machine[]>(initialMachines);

  const [templates, setTemplates] = useState<Template[]>(initaltemplates);
  const [purchaseOrders, setPurchaseOrders] = useState<PurchaseOrder[]>(initalPurchaseOrders);
  const [schedules, setSchedules] = useState<Schedule[]>([]);

  const [errorMasters, setErrorMasters] = useState<ErrorMaster[]>(initialErrorMasters);
  const [errorLogs, setErrorLogs] = useState<ErrorLog[]>([]);
  const [maintenanceChecks, setMaintenanceChecks] = useState<MaintenanceCheck[]>(initialMaintenanceChecks);
  const [maintenanceLogs, setMaintenanceLogs] = useState<MaintenanceLog[]>([]);

  return (
    <MasterDataContext.Provider value={{
      departments, setDepartments,
      users, setUsers,
      molds, setMolds,
      operations, setOperations,
      opContents, setOpContents,
      machineTypes, setMachineTypes,
      machines, setMachines,
      templates, setTemplates,
      purchaseOrders, setPurchaseOrders,
      schedules, setSchedules,
      errorMasters, setErrorMasters,
      errorLogs, setErrorLogs,
      maintenanceChecks, setMaintenanceChecks,
      maintenanceLogs, setMaintenanceLogs
    }}>
      {children}
    </MasterDataContext.Provider>
  );
};
