var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Type } from 'class-transformer';
import { IsIn, IsInt, IsOptional, IsString, Max, MaxLength, Min, } from 'class-validator';
export class LighthouseHistoryDto {
    page = 1;
    limit = 20;
    url;
    device;
    status;
    sort = 'desc';
}
__decorate([
    IsOptional(),
    Type(() => Number),
    IsInt(),
    Min(1),
    __metadata("design:type", Object)
], LighthouseHistoryDto.prototype, "page", void 0);
__decorate([
    IsOptional(),
    Type(() => Number),
    IsInt(),
    Min(1),
    Max(100),
    __metadata("design:type", Object)
], LighthouseHistoryDto.prototype, "limit", void 0);
__decorate([
    IsOptional(),
    IsString(),
    MaxLength(2048),
    __metadata("design:type", String)
], LighthouseHistoryDto.prototype, "url", void 0);
__decorate([
    IsOptional(),
    IsIn(['mobile', 'desktop']),
    __metadata("design:type", String)
], LighthouseHistoryDto.prototype, "device", void 0);
__decorate([
    IsOptional(),
    IsIn(['pending', 'processing', 'completed', 'failed']),
    __metadata("design:type", String)
], LighthouseHistoryDto.prototype, "status", void 0);
__decorate([
    IsOptional(),
    IsIn(['asc', 'desc']),
    __metadata("design:type", String)
], LighthouseHistoryDto.prototype, "sort", void 0);
//# sourceMappingURL=lighthouse-history.dto.js.map