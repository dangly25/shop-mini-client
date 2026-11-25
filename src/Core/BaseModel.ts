
export class KeyValueDropdown<T, TOptions = unknown> {
    key: T;
    value: string;
    options?: TOptions;

    constructor(
        key: T,
        value: string,
        options?: TOptions
    ) {
        this.key = key;
        this.value = value;
        this.options = options;
    }
}

// ================= RESULT =================

export interface BaseResult<T> {
    statusCode: number;
    message?: string | null;
    success: boolean;
    result?: T | null;
}

export class CreatedResult<T> implements BaseResult<T> {
    statusCode = 201;
    success = true;
    message?: string;
    result?: T | null;

    constructor(message: string, result: T | null = null) {
        this.message = message;
        this.result = result;
    }
}

export class SuccessResult<T> implements BaseResult<T> {
    statusCode = 200;
    success = true;
    message?: string;
    result?: T | null;

    constructor(message: string, result: T | null = null) {
        this.message = message;
        this.result = result;
    }
}

export class ErrorResult<T> implements BaseResult<T> {
    statusCode = 400;
    success = false;
    message?: string;
    result?: T | null;

    constructor(message: string, result: T | null = null) {
        this.message = message;
        this.result = result;
    }
}

export class ServerErrorResult<T> implements BaseResult<T> {
    statusCode = 500;
    success = false;
    message?: string;
    result?: T | null;

    constructor(message: string, result: T | null = null) {
        this.message = message;
        this.result = result;
    }
}

export class NotFoundResult<T> implements BaseResult<T> {
    statusCode = 404;
    success = false;
    message?: string;
    result?: T | null;

    constructor(message: string, result: T | null = null) {
        this.message = message;
        this.result = result;
    }
}

export class UnAuthorizeResult<T> implements BaseResult<T> {
    statusCode = 401;
    success = false;
    message?: string;
    result?: T | null = null;

    constructor(message: string) {
        this.message = message;
    }
}

// ================= BASE ID =================

export interface BaseGuid {
    id: string;
}

export interface BaseIdentity {
    id: number;
}

export interface BaseString {
    id: string;
}

// ================= GUID AUDIT =================

export interface BaseGuid_Audit_SoftDelete extends BaseGuid {
    createdDate: string;
    modifiedDate: string | null;
    isDeleted: boolean;
    deletedAt: string | null;
}

export interface BaseGuid_Entity_Audit extends BaseGuid {
    createdDate: string;
    modifiedDate: string | null;
    createdBy: string;
    modifiedBy: string;
}

export interface BaseGuid_Entity_Audit_SoftDelete
    extends BaseGuid {
    createdDate: string;
    modifiedDate: string | null;
    createdBy: string;
    modifiedBy: string;
    isDeleted: boolean;
    deletedAt: string | null;
}

// ================= IDENTITY AUDIT =================

export interface BaseIdentity_Audit_SoftDelete
    extends BaseIdentity {
    createdDate: string;
    modifiedDate: string | null;
    isDeleted: boolean;
    deletedAt: string | null;
}

export interface BaseIdentity_Entity_Audit
    extends BaseIdentity {
    createdDate: string;
    modifiedDate: string | null;
    createdBy: string;
    modifiedBy: string;
}

export interface BaseIdentity_Entity_Audit_SoftDelete
    extends BaseIdentity {
    createdDate: string;
    modifiedDate: string | null;
    createdBy: string;
    modifiedBy: string;
    isDeleted: boolean;
    deletedAt: string | null;
}

// ================= STRING AUDIT =================

export interface BaseString_Audit_SoftDelete
    extends BaseString {
    createdDate: string;
    modifiedDate: string | null;
    isDeleted: boolean;
    deletedAt: string | null;
}

export interface BaseString_Entity_Audit
    extends BaseString {
    createdDate: string;
    modifiedDate: string | null;
    createdBy: string;
    modifiedBy: string;
}

export interface BaseString_Entity_Audit_SoftDelete
    extends BaseString {
    createdDate: string;
    modifiedDate: string | null;
    createdBy: string;
    modifiedBy: string;
    isDeleted: boolean;
    deletedAt: string | null;
}

// ================= FILTER =================

export interface BaseFilter {
    keyword: string;
}

// ================= MEDIA =================

export class MediaFile {
    fileName?: string | null;
    type?: string | null;
    size?: number;
    extention?: string | null;
    fileBase?: string | null;
}

export class MultipleMediaFile {
    fileName?: string;
    value?: string;
    isRemove?: boolean;
}
