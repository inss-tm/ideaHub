"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
const client_1 = require("@prisma/client");
const bcrypt = require("bcrypt");
const prisma_service_1 = require("../prisma/prisma.service");
let AuthService = class AuthService {
    prisma;
    jwtService;
    constructor(prisma, jwtService) {
        this.prisma = prisma;
        this.jwtService = jwtService;
    }
    sanitizeUser(user) {
        const { passwordHash: _removed, ...safe } = user;
        return safe;
    }
    signToken(user) {
        return this.jwtService.sign({
            sub: user.id,
            role: user.role,
        });
    }
    async signup(dto) {
        const username = dto.username.trim().toLowerCase().replace(/^@/, '');
        const email = dto.email.trim().toLowerCase();
        const name = dto.name?.trim() || username;
        const existing = await this.prisma.user.findFirst({
            where: {
                OR: [{ username }, { email }],
            },
        });
        if (existing) {
            if (existing.username === username) {
                throw new common_1.ConflictException('That username is already taken.');
            }
            throw new common_1.ConflictException('An account with this email already exists.');
        }
        const passwordHash = await bcrypt.hash(dto.password, 10);
        const user = await this.prisma.user.create({
            data: {
                name,
                username,
                email,
                passwordHash,
                role: client_1.UserRole.MEMBER,
            },
        });
        return {
            accessToken: this.signToken(user),
            user: this.sanitizeUser(user),
        };
    }
    async login(dto) {
        const clean = dto.identifier.trim().toLowerCase();
        const user = await this.prisma.user.findFirst({
            where: {
                OR: [{ email: clean }, { username: clean }],
            },
        });
        if (!user) {
            throw new common_1.UnauthorizedException('Invalid email/username or password.');
        }
        const matches = await bcrypt.compare(dto.password, user.passwordHash);
        if (!matches) {
            throw new common_1.UnauthorizedException('Invalid email/username or password.');
        }
        return {
            accessToken: this.signToken(user),
            user: this.sanitizeUser(user),
        };
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        jwt_1.JwtService])
], AuthService);
//# sourceMappingURL=auth.service.js.map