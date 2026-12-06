import type { FindAllBaseRespone } from "./base.type";

export interface Unit {
  id: number;
  code: string;
  name: string;
  conversion_gram: number;
}

export interface UnitForm extends Omit<Unit, "id" | "code"> {}

export interface UnitQuery {
  page: number;
  limit: number;
  search?: string;
}

export interface UnitCreate {
  unit: {
    name: string;
    conversion_gram: number;
  };
}

export interface FindAllUnitResponse extends FindAllBaseRespone {
  units: Unit[];
}
