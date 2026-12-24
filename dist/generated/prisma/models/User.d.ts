import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
export type UserModel = runtime.Types.Result.DefaultSelection<Prisma.$UserPayload>;
export type AggregateUser = {
    _count: UserCountAggregateOutputType | null;
    _min: UserMinAggregateOutputType | null;
    _max: UserMaxAggregateOutputType | null;
};
export type UserMinAggregateOutputType = {
    id: string | null;
    email: string | null;
    passwordHash: string | null;
    role: $Enums.AccountRole | null;
    disabled: boolean | null;
    plan: $Enums.PlanTier | null;
    subscriptionStatus: $Enums.SubscriptionStatus | null;
    subscriptionEndsAt: Date | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type UserMaxAggregateOutputType = {
    id: string | null;
    email: string | null;
    passwordHash: string | null;
    role: $Enums.AccountRole | null;
    disabled: boolean | null;
    plan: $Enums.PlanTier | null;
    subscriptionStatus: $Enums.SubscriptionStatus | null;
    subscriptionEndsAt: Date | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type UserCountAggregateOutputType = {
    id: number;
    email: number;
    passwordHash: number;
    role: number;
    disabled: number;
    plan: number;
    subscriptionStatus: number;
    subscriptionEndsAt: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type UserMinAggregateInputType = {
    id?: true;
    email?: true;
    passwordHash?: true;
    role?: true;
    disabled?: true;
    plan?: true;
    subscriptionStatus?: true;
    subscriptionEndsAt?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type UserMaxAggregateInputType = {
    id?: true;
    email?: true;
    passwordHash?: true;
    role?: true;
    disabled?: true;
    plan?: true;
    subscriptionStatus?: true;
    subscriptionEndsAt?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type UserCountAggregateInputType = {
    id?: true;
    email?: true;
    passwordHash?: true;
    role?: true;
    disabled?: true;
    plan?: true;
    subscriptionStatus?: true;
    subscriptionEndsAt?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type UserAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.UserWhereInput;
    orderBy?: Prisma.UserOrderByWithRelationInput | Prisma.UserOrderByWithRelationInput[];
    cursor?: Prisma.UserWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | UserCountAggregateInputType;
    _min?: UserMinAggregateInputType;
    _max?: UserMaxAggregateInputType;
};
export type GetUserAggregateType<T extends UserAggregateArgs> = {
    [P in keyof T & keyof AggregateUser]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateUser[P]> : Prisma.GetScalarType<T[P], AggregateUser[P]>;
};
export type UserGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.UserWhereInput;
    orderBy?: Prisma.UserOrderByWithAggregationInput | Prisma.UserOrderByWithAggregationInput[];
    by: Prisma.UserScalarFieldEnum[] | Prisma.UserScalarFieldEnum;
    having?: Prisma.UserScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: UserCountAggregateInputType | true;
    _min?: UserMinAggregateInputType;
    _max?: UserMaxAggregateInputType;
};
export type UserGroupByOutputType = {
    id: string;
    email: string;
    passwordHash: string;
    role: $Enums.AccountRole;
    disabled: boolean;
    plan: $Enums.PlanTier;
    subscriptionStatus: $Enums.SubscriptionStatus;
    subscriptionEndsAt: Date | null;
    createdAt: Date;
    updatedAt: Date;
    _count: UserCountAggregateOutputType | null;
    _min: UserMinAggregateOutputType | null;
    _max: UserMaxAggregateOutputType | null;
};
export type GetUserGroupByPayload<T extends UserGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<UserGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof UserGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], UserGroupByOutputType[P]> : Prisma.GetScalarType<T[P], UserGroupByOutputType[P]>;
}>>;
export type UserWhereInput = {
    AND?: Prisma.UserWhereInput | Prisma.UserWhereInput[];
    OR?: Prisma.UserWhereInput[];
    NOT?: Prisma.UserWhereInput | Prisma.UserWhereInput[];
    id?: Prisma.StringFilter<"User"> | string;
    email?: Prisma.StringFilter<"User"> | string;
    passwordHash?: Prisma.StringFilter<"User"> | string;
    role?: Prisma.EnumAccountRoleFilter<"User"> | $Enums.AccountRole;
    disabled?: Prisma.BoolFilter<"User"> | boolean;
    plan?: Prisma.EnumPlanTierFilter<"User"> | $Enums.PlanTier;
    subscriptionStatus?: Prisma.EnumSubscriptionStatusFilter<"User"> | $Enums.SubscriptionStatus;
    subscriptionEndsAt?: Prisma.DateTimeNullableFilter<"User"> | Date | string | null;
    createdAt?: Prisma.DateTimeFilter<"User"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"User"> | Date | string;
    sessions?: Prisma.SessionListRelationFilter;
    projects?: Prisma.ProjectListRelationFilter;
    lighthouseAnalyses?: Prisma.LighthouseAnalysisListRelationFilter;
    passwordResetTokens?: Prisma.PasswordResetTokenListRelationFilter;
    billingCheckouts?: Prisma.BillingCheckoutListRelationFilter;
    billingEvents?: Prisma.BillingEventListRelationFilter;
};
export type UserOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    passwordHash?: Prisma.SortOrder;
    role?: Prisma.SortOrder;
    disabled?: Prisma.SortOrder;
    plan?: Prisma.SortOrder;
    subscriptionStatus?: Prisma.SortOrder;
    subscriptionEndsAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    sessions?: Prisma.SessionOrderByRelationAggregateInput;
    projects?: Prisma.ProjectOrderByRelationAggregateInput;
    lighthouseAnalyses?: Prisma.LighthouseAnalysisOrderByRelationAggregateInput;
    passwordResetTokens?: Prisma.PasswordResetTokenOrderByRelationAggregateInput;
    billingCheckouts?: Prisma.BillingCheckoutOrderByRelationAggregateInput;
    billingEvents?: Prisma.BillingEventOrderByRelationAggregateInput;
};
export type UserWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    email?: string;
    AND?: Prisma.UserWhereInput | Prisma.UserWhereInput[];
    OR?: Prisma.UserWhereInput[];
    NOT?: Prisma.UserWhereInput | Prisma.UserWhereInput[];
    passwordHash?: Prisma.StringFilter<"User"> | string;
    role?: Prisma.EnumAccountRoleFilter<"User"> | $Enums.AccountRole;
    disabled?: Prisma.BoolFilter<"User"> | boolean;
    plan?: Prisma.EnumPlanTierFilter<"User"> | $Enums.PlanTier;
    subscriptionStatus?: Prisma.EnumSubscriptionStatusFilter<"User"> | $Enums.SubscriptionStatus;
    subscriptionEndsAt?: Prisma.DateTimeNullableFilter<"User"> | Date | string | null;
    createdAt?: Prisma.DateTimeFilter<"User"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"User"> | Date | string;
    sessions?: Prisma.SessionListRelationFilter;
    projects?: Prisma.ProjectListRelationFilter;
    lighthouseAnalyses?: Prisma.LighthouseAnalysisListRelationFilter;
    passwordResetTokens?: Prisma.PasswordResetTokenListRelationFilter;
    billingCheckouts?: Prisma.BillingCheckoutListRelationFilter;
    billingEvents?: Prisma.BillingEventListRelationFilter;
}, "id" | "email">;
export type UserOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    passwordHash?: Prisma.SortOrder;
    role?: Prisma.SortOrder;
    disabled?: Prisma.SortOrder;
    plan?: Prisma.SortOrder;
    subscriptionStatus?: Prisma.SortOrder;
    subscriptionEndsAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.UserCountOrderByAggregateInput;
    _max?: Prisma.UserMaxOrderByAggregateInput;
    _min?: Prisma.UserMinOrderByAggregateInput;
};
export type UserScalarWhereWithAggregatesInput = {
    AND?: Prisma.UserScalarWhereWithAggregatesInput | Prisma.UserScalarWhereWithAggregatesInput[];
    OR?: Prisma.UserScalarWhereWithAggregatesInput[];
    NOT?: Prisma.UserScalarWhereWithAggregatesInput | Prisma.UserScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"User"> | string;
    email?: Prisma.StringWithAggregatesFilter<"User"> | string;
    passwordHash?: Prisma.StringWithAggregatesFilter<"User"> | string;
    role?: Prisma.EnumAccountRoleWithAggregatesFilter<"User"> | $Enums.AccountRole;
    disabled?: Prisma.BoolWithAggregatesFilter<"User"> | boolean;
    plan?: Prisma.EnumPlanTierWithAggregatesFilter<"User"> | $Enums.PlanTier;
    subscriptionStatus?: Prisma.EnumSubscriptionStatusWithAggregatesFilter<"User"> | $Enums.SubscriptionStatus;
    subscriptionEndsAt?: Prisma.DateTimeNullableWithAggregatesFilter<"User"> | Date | string | null;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"User"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"User"> | Date | string;
};
export type UserCreateInput = {
    id?: string;
    email: string;
    passwordHash: string;
    role?: $Enums.AccountRole;
    disabled?: boolean;
    plan?: $Enums.PlanTier;
    subscriptionStatus?: $Enums.SubscriptionStatus;
    subscriptionEndsAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    sessions?: Prisma.SessionCreateNestedManyWithoutUserInput;
    projects?: Prisma.ProjectCreateNestedManyWithoutUserInput;
    lighthouseAnalyses?: Prisma.LighthouseAnalysisCreateNestedManyWithoutUserInput;
    passwordResetTokens?: Prisma.PasswordResetTokenCreateNestedManyWithoutUserInput;
    billingCheckouts?: Prisma.BillingCheckoutCreateNestedManyWithoutUserInput;
    billingEvents?: Prisma.BillingEventCreateNestedManyWithoutUserInput;
};
export type UserUncheckedCreateInput = {
    id?: string;
    email: string;
    passwordHash: string;
    role?: $Enums.AccountRole;
    disabled?: boolean;
    plan?: $Enums.PlanTier;
    subscriptionStatus?: $Enums.SubscriptionStatus;
    subscriptionEndsAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    sessions?: Prisma.SessionUncheckedCreateNestedManyWithoutUserInput;
    projects?: Prisma.ProjectUncheckedCreateNestedManyWithoutUserInput;
    lighthouseAnalyses?: Prisma.LighthouseAnalysisUncheckedCreateNestedManyWithoutUserInput;
    passwordResetTokens?: Prisma.PasswordResetTokenUncheckedCreateNestedManyWithoutUserInput;
    billingCheckouts?: Prisma.BillingCheckoutUncheckedCreateNestedManyWithoutUserInput;
    billingEvents?: Prisma.BillingEventUncheckedCreateNestedManyWithoutUserInput;
};
export type UserUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    passwordHash?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumAccountRoleFieldUpdateOperationsInput | $Enums.AccountRole;
    disabled?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    plan?: Prisma.EnumPlanTierFieldUpdateOperationsInput | $Enums.PlanTier;
    subscriptionStatus?: Prisma.EnumSubscriptionStatusFieldUpdateOperationsInput | $Enums.SubscriptionStatus;
    subscriptionEndsAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    sessions?: Prisma.SessionUpdateManyWithoutUserNestedInput;
    projects?: Prisma.ProjectUpdateManyWithoutUserNestedInput;
    lighthouseAnalyses?: Prisma.LighthouseAnalysisUpdateManyWithoutUserNestedInput;
    passwordResetTokens?: Prisma.PasswordResetTokenUpdateManyWithoutUserNestedInput;
    billingCheckouts?: Prisma.BillingCheckoutUpdateManyWithoutUserNestedInput;
    billingEvents?: Prisma.BillingEventUpdateManyWithoutUserNestedInput;
};
export type UserUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    passwordHash?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumAccountRoleFieldUpdateOperationsInput | $Enums.AccountRole;
    disabled?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    plan?: Prisma.EnumPlanTierFieldUpdateOperationsInput | $Enums.PlanTier;
    subscriptionStatus?: Prisma.EnumSubscriptionStatusFieldUpdateOperationsInput | $Enums.SubscriptionStatus;
    subscriptionEndsAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    sessions?: Prisma.SessionUncheckedUpdateManyWithoutUserNestedInput;
    projects?: Prisma.ProjectUncheckedUpdateManyWithoutUserNestedInput;
    lighthouseAnalyses?: Prisma.LighthouseAnalysisUncheckedUpdateManyWithoutUserNestedInput;
    passwordResetTokens?: Prisma.PasswordResetTokenUncheckedUpdateManyWithoutUserNestedInput;
    billingCheckouts?: Prisma.BillingCheckoutUncheckedUpdateManyWithoutUserNestedInput;
    billingEvents?: Prisma.BillingEventUncheckedUpdateManyWithoutUserNestedInput;
};
export type UserCreateManyInput = {
    id?: string;
    email: string;
    passwordHash: string;
    role?: $Enums.AccountRole;
    disabled?: boolean;
    plan?: $Enums.PlanTier;
    subscriptionStatus?: $Enums.SubscriptionStatus;
    subscriptionEndsAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type UserUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    passwordHash?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumAccountRoleFieldUpdateOperationsInput | $Enums.AccountRole;
    disabled?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    plan?: Prisma.EnumPlanTierFieldUpdateOperationsInput | $Enums.PlanTier;
    subscriptionStatus?: Prisma.EnumSubscriptionStatusFieldUpdateOperationsInput | $Enums.SubscriptionStatus;
    subscriptionEndsAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type UserUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    passwordHash?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumAccountRoleFieldUpdateOperationsInput | $Enums.AccountRole;
    disabled?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    plan?: Prisma.EnumPlanTierFieldUpdateOperationsInput | $Enums.PlanTier;
    subscriptionStatus?: Prisma.EnumSubscriptionStatusFieldUpdateOperationsInput | $Enums.SubscriptionStatus;
    subscriptionEndsAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type UserCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    passwordHash?: Prisma.SortOrder;
    role?: Prisma.SortOrder;
    disabled?: Prisma.SortOrder;
    plan?: Prisma.SortOrder;
    subscriptionStatus?: Prisma.SortOrder;
    subscriptionEndsAt?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type UserMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    passwordHash?: Prisma.SortOrder;
    role?: Prisma.SortOrder;
    disabled?: Prisma.SortOrder;
    plan?: Prisma.SortOrder;
    subscriptionStatus?: Prisma.SortOrder;
    subscriptionEndsAt?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type UserMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    passwordHash?: Prisma.SortOrder;
    role?: Prisma.SortOrder;
    disabled?: Prisma.SortOrder;
    plan?: Prisma.SortOrder;
    subscriptionStatus?: Prisma.SortOrder;
    subscriptionEndsAt?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type UserScalarRelationFilter = {
    is?: Prisma.UserWhereInput;
    isNot?: Prisma.UserWhereInput;
};
export type StringFieldUpdateOperationsInput = {
    set?: string;
};
export type EnumAccountRoleFieldUpdateOperationsInput = {
    set?: $Enums.AccountRole;
};
export type BoolFieldUpdateOperationsInput = {
    set?: boolean;
};
export type EnumPlanTierFieldUpdateOperationsInput = {
    set?: $Enums.PlanTier;
};
export type EnumSubscriptionStatusFieldUpdateOperationsInput = {
    set?: $Enums.SubscriptionStatus;
};
export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null;
};
export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string;
};
export type UserCreateNestedOneWithoutPasswordResetTokensInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutPasswordResetTokensInput, Prisma.UserUncheckedCreateWithoutPasswordResetTokensInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutPasswordResetTokensInput;
    connect?: Prisma.UserWhereUniqueInput;
};
export type UserUpdateOneRequiredWithoutPasswordResetTokensNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutPasswordResetTokensInput, Prisma.UserUncheckedCreateWithoutPasswordResetTokensInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutPasswordResetTokensInput;
    upsert?: Prisma.UserUpsertWithoutPasswordResetTokensInput;
    connect?: Prisma.UserWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UserUpdateToOneWithWhereWithoutPasswordResetTokensInput, Prisma.UserUpdateWithoutPasswordResetTokensInput>, Prisma.UserUncheckedUpdateWithoutPasswordResetTokensInput>;
};
export type UserCreateNestedOneWithoutBillingCheckoutsInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutBillingCheckoutsInput, Prisma.UserUncheckedCreateWithoutBillingCheckoutsInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutBillingCheckoutsInput;
    connect?: Prisma.UserWhereUniqueInput;
};
export type UserUpdateOneRequiredWithoutBillingCheckoutsNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutBillingCheckoutsInput, Prisma.UserUncheckedCreateWithoutBillingCheckoutsInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutBillingCheckoutsInput;
    upsert?: Prisma.UserUpsertWithoutBillingCheckoutsInput;
    connect?: Prisma.UserWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UserUpdateToOneWithWhereWithoutBillingCheckoutsInput, Prisma.UserUpdateWithoutBillingCheckoutsInput>, Prisma.UserUncheckedUpdateWithoutBillingCheckoutsInput>;
};
export type UserCreateNestedOneWithoutBillingEventsInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutBillingEventsInput, Prisma.UserUncheckedCreateWithoutBillingEventsInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutBillingEventsInput;
    connect?: Prisma.UserWhereUniqueInput;
};
export type UserUpdateOneRequiredWithoutBillingEventsNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutBillingEventsInput, Prisma.UserUncheckedCreateWithoutBillingEventsInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutBillingEventsInput;
    upsert?: Prisma.UserUpsertWithoutBillingEventsInput;
    connect?: Prisma.UserWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UserUpdateToOneWithWhereWithoutBillingEventsInput, Prisma.UserUpdateWithoutBillingEventsInput>, Prisma.UserUncheckedUpdateWithoutBillingEventsInput>;
};
export type UserCreateNestedOneWithoutLighthouseAnalysesInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutLighthouseAnalysesInput, Prisma.UserUncheckedCreateWithoutLighthouseAnalysesInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutLighthouseAnalysesInput;
    connect?: Prisma.UserWhereUniqueInput;
};
export type UserUpdateOneRequiredWithoutLighthouseAnalysesNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutLighthouseAnalysesInput, Prisma.UserUncheckedCreateWithoutLighthouseAnalysesInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutLighthouseAnalysesInput;
    upsert?: Prisma.UserUpsertWithoutLighthouseAnalysesInput;
    connect?: Prisma.UserWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UserUpdateToOneWithWhereWithoutLighthouseAnalysesInput, Prisma.UserUpdateWithoutLighthouseAnalysesInput>, Prisma.UserUncheckedUpdateWithoutLighthouseAnalysesInput>;
};
export type UserCreateNestedOneWithoutSessionsInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutSessionsInput, Prisma.UserUncheckedCreateWithoutSessionsInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutSessionsInput;
    connect?: Prisma.UserWhereUniqueInput;
};
export type UserUpdateOneRequiredWithoutSessionsNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutSessionsInput, Prisma.UserUncheckedCreateWithoutSessionsInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutSessionsInput;
    upsert?: Prisma.UserUpsertWithoutSessionsInput;
    connect?: Prisma.UserWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UserUpdateToOneWithWhereWithoutSessionsInput, Prisma.UserUpdateWithoutSessionsInput>, Prisma.UserUncheckedUpdateWithoutSessionsInput>;
};
export type UserCreateNestedOneWithoutProjectsInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutProjectsInput, Prisma.UserUncheckedCreateWithoutProjectsInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutProjectsInput;
    connect?: Prisma.UserWhereUniqueInput;
};
export type UserUpdateOneRequiredWithoutProjectsNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutProjectsInput, Prisma.UserUncheckedCreateWithoutProjectsInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutProjectsInput;
    upsert?: Prisma.UserUpsertWithoutProjectsInput;
    connect?: Prisma.UserWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UserUpdateToOneWithWhereWithoutProjectsInput, Prisma.UserUpdateWithoutProjectsInput>, Prisma.UserUncheckedUpdateWithoutProjectsInput>;
};
export type UserCreateWithoutPasswordResetTokensInput = {
    id?: string;
    email: string;
    passwordHash: string;
    role?: $Enums.AccountRole;
    disabled?: boolean;
    plan?: $Enums.PlanTier;
    subscriptionStatus?: $Enums.SubscriptionStatus;
    subscriptionEndsAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    sessions?: Prisma.SessionCreateNestedManyWithoutUserInput;
    projects?: Prisma.ProjectCreateNestedManyWithoutUserInput;
    lighthouseAnalyses?: Prisma.LighthouseAnalysisCreateNestedManyWithoutUserInput;
    billingCheckouts?: Prisma.BillingCheckoutCreateNestedManyWithoutUserInput;
    billingEvents?: Prisma.BillingEventCreateNestedManyWithoutUserInput;
};
export type UserUncheckedCreateWithoutPasswordResetTokensInput = {
    id?: string;
    email: string;
    passwordHash: string;
    role?: $Enums.AccountRole;
    disabled?: boolean;
    plan?: $Enums.PlanTier;
    subscriptionStatus?: $Enums.SubscriptionStatus;
    subscriptionEndsAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    sessions?: Prisma.SessionUncheckedCreateNestedManyWithoutUserInput;
    projects?: Prisma.ProjectUncheckedCreateNestedManyWithoutUserInput;
    lighthouseAnalyses?: Prisma.LighthouseAnalysisUncheckedCreateNestedManyWithoutUserInput;
    billingCheckouts?: Prisma.BillingCheckoutUncheckedCreateNestedManyWithoutUserInput;
    billingEvents?: Prisma.BillingEventUncheckedCreateNestedManyWithoutUserInput;
};
export type UserCreateOrConnectWithoutPasswordResetTokensInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutPasswordResetTokensInput, Prisma.UserUncheckedCreateWithoutPasswordResetTokensInput>;
};
export type UserUpsertWithoutPasswordResetTokensInput = {
    update: Prisma.XOR<Prisma.UserUpdateWithoutPasswordResetTokensInput, Prisma.UserUncheckedUpdateWithoutPasswordResetTokensInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutPasswordResetTokensInput, Prisma.UserUncheckedCreateWithoutPasswordResetTokensInput>;
    where?: Prisma.UserWhereInput;
};
export type UserUpdateToOneWithWhereWithoutPasswordResetTokensInput = {
    where?: Prisma.UserWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutPasswordResetTokensInput, Prisma.UserUncheckedUpdateWithoutPasswordResetTokensInput>;
};
export type UserUpdateWithoutPasswordResetTokensInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    passwordHash?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumAccountRoleFieldUpdateOperationsInput | $Enums.AccountRole;
    disabled?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    plan?: Prisma.EnumPlanTierFieldUpdateOperationsInput | $Enums.PlanTier;
    subscriptionStatus?: Prisma.EnumSubscriptionStatusFieldUpdateOperationsInput | $Enums.SubscriptionStatus;
    subscriptionEndsAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    sessions?: Prisma.SessionUpdateManyWithoutUserNestedInput;
    projects?: Prisma.ProjectUpdateManyWithoutUserNestedInput;
    lighthouseAnalyses?: Prisma.LighthouseAnalysisUpdateManyWithoutUserNestedInput;
    billingCheckouts?: Prisma.BillingCheckoutUpdateManyWithoutUserNestedInput;
    billingEvents?: Prisma.BillingEventUpdateManyWithoutUserNestedInput;
};
export type UserUncheckedUpdateWithoutPasswordResetTokensInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    passwordHash?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumAccountRoleFieldUpdateOperationsInput | $Enums.AccountRole;
    disabled?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    plan?: Prisma.EnumPlanTierFieldUpdateOperationsInput | $Enums.PlanTier;
    subscriptionStatus?: Prisma.EnumSubscriptionStatusFieldUpdateOperationsInput | $Enums.SubscriptionStatus;
    subscriptionEndsAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    sessions?: Prisma.SessionUncheckedUpdateManyWithoutUserNestedInput;
    projects?: Prisma.ProjectUncheckedUpdateManyWithoutUserNestedInput;
    lighthouseAnalyses?: Prisma.LighthouseAnalysisUncheckedUpdateManyWithoutUserNestedInput;
    billingCheckouts?: Prisma.BillingCheckoutUncheckedUpdateManyWithoutUserNestedInput;
    billingEvents?: Prisma.BillingEventUncheckedUpdateManyWithoutUserNestedInput;
};
export type UserCreateWithoutBillingCheckoutsInput = {
    id?: string;
    email: string;
    passwordHash: string;
    role?: $Enums.AccountRole;
    disabled?: boolean;
    plan?: $Enums.PlanTier;
    subscriptionStatus?: $Enums.SubscriptionStatus;
    subscriptionEndsAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    sessions?: Prisma.SessionCreateNestedManyWithoutUserInput;
    projects?: Prisma.ProjectCreateNestedManyWithoutUserInput;
    lighthouseAnalyses?: Prisma.LighthouseAnalysisCreateNestedManyWithoutUserInput;
    passwordResetTokens?: Prisma.PasswordResetTokenCreateNestedManyWithoutUserInput;
    billingEvents?: Prisma.BillingEventCreateNestedManyWithoutUserInput;
};
export type UserUncheckedCreateWithoutBillingCheckoutsInput = {
    id?: string;
    email: string;
    passwordHash: string;
    role?: $Enums.AccountRole;
    disabled?: boolean;
    plan?: $Enums.PlanTier;
    subscriptionStatus?: $Enums.SubscriptionStatus;
    subscriptionEndsAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    sessions?: Prisma.SessionUncheckedCreateNestedManyWithoutUserInput;
    projects?: Prisma.ProjectUncheckedCreateNestedManyWithoutUserInput;
    lighthouseAnalyses?: Prisma.LighthouseAnalysisUncheckedCreateNestedManyWithoutUserInput;
    passwordResetTokens?: Prisma.PasswordResetTokenUncheckedCreateNestedManyWithoutUserInput;
    billingEvents?: Prisma.BillingEventUncheckedCreateNestedManyWithoutUserInput;
};
export type UserCreateOrConnectWithoutBillingCheckoutsInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutBillingCheckoutsInput, Prisma.UserUncheckedCreateWithoutBillingCheckoutsInput>;
};
export type UserUpsertWithoutBillingCheckoutsInput = {
    update: Prisma.XOR<Prisma.UserUpdateWithoutBillingCheckoutsInput, Prisma.UserUncheckedUpdateWithoutBillingCheckoutsInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutBillingCheckoutsInput, Prisma.UserUncheckedCreateWithoutBillingCheckoutsInput>;
    where?: Prisma.UserWhereInput;
};
export type UserUpdateToOneWithWhereWithoutBillingCheckoutsInput = {
    where?: Prisma.UserWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutBillingCheckoutsInput, Prisma.UserUncheckedUpdateWithoutBillingCheckoutsInput>;
};
export type UserUpdateWithoutBillingCheckoutsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    passwordHash?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumAccountRoleFieldUpdateOperationsInput | $Enums.AccountRole;
    disabled?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    plan?: Prisma.EnumPlanTierFieldUpdateOperationsInput | $Enums.PlanTier;
    subscriptionStatus?: Prisma.EnumSubscriptionStatusFieldUpdateOperationsInput | $Enums.SubscriptionStatus;
    subscriptionEndsAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    sessions?: Prisma.SessionUpdateManyWithoutUserNestedInput;
    projects?: Prisma.ProjectUpdateManyWithoutUserNestedInput;
    lighthouseAnalyses?: Prisma.LighthouseAnalysisUpdateManyWithoutUserNestedInput;
    passwordResetTokens?: Prisma.PasswordResetTokenUpdateManyWithoutUserNestedInput;
    billingEvents?: Prisma.BillingEventUpdateManyWithoutUserNestedInput;
};
export type UserUncheckedUpdateWithoutBillingCheckoutsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    passwordHash?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumAccountRoleFieldUpdateOperationsInput | $Enums.AccountRole;
    disabled?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    plan?: Prisma.EnumPlanTierFieldUpdateOperationsInput | $Enums.PlanTier;
    subscriptionStatus?: Prisma.EnumSubscriptionStatusFieldUpdateOperationsInput | $Enums.SubscriptionStatus;
    subscriptionEndsAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    sessions?: Prisma.SessionUncheckedUpdateManyWithoutUserNestedInput;
    projects?: Prisma.ProjectUncheckedUpdateManyWithoutUserNestedInput;
    lighthouseAnalyses?: Prisma.LighthouseAnalysisUncheckedUpdateManyWithoutUserNestedInput;
    passwordResetTokens?: Prisma.PasswordResetTokenUncheckedUpdateManyWithoutUserNestedInput;
    billingEvents?: Prisma.BillingEventUncheckedUpdateManyWithoutUserNestedInput;
};
export type UserCreateWithoutBillingEventsInput = {
    id?: string;
    email: string;
    passwordHash: string;
    role?: $Enums.AccountRole;
    disabled?: boolean;
    plan?: $Enums.PlanTier;
    subscriptionStatus?: $Enums.SubscriptionStatus;
    subscriptionEndsAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    sessions?: Prisma.SessionCreateNestedManyWithoutUserInput;
    projects?: Prisma.ProjectCreateNestedManyWithoutUserInput;
    lighthouseAnalyses?: Prisma.LighthouseAnalysisCreateNestedManyWithoutUserInput;
    passwordResetTokens?: Prisma.PasswordResetTokenCreateNestedManyWithoutUserInput;
    billingCheckouts?: Prisma.BillingCheckoutCreateNestedManyWithoutUserInput;
};
export type UserUncheckedCreateWithoutBillingEventsInput = {
    id?: string;
    email: string;
    passwordHash: string;
    role?: $Enums.AccountRole;
    disabled?: boolean;
    plan?: $Enums.PlanTier;
    subscriptionStatus?: $Enums.SubscriptionStatus;
    subscriptionEndsAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    sessions?: Prisma.SessionUncheckedCreateNestedManyWithoutUserInput;
    projects?: Prisma.ProjectUncheckedCreateNestedManyWithoutUserInput;
    lighthouseAnalyses?: Prisma.LighthouseAnalysisUncheckedCreateNestedManyWithoutUserInput;
    passwordResetTokens?: Prisma.PasswordResetTokenUncheckedCreateNestedManyWithoutUserInput;
    billingCheckouts?: Prisma.BillingCheckoutUncheckedCreateNestedManyWithoutUserInput;
};
export type UserCreateOrConnectWithoutBillingEventsInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutBillingEventsInput, Prisma.UserUncheckedCreateWithoutBillingEventsInput>;
};
export type UserUpsertWithoutBillingEventsInput = {
    update: Prisma.XOR<Prisma.UserUpdateWithoutBillingEventsInput, Prisma.UserUncheckedUpdateWithoutBillingEventsInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutBillingEventsInput, Prisma.UserUncheckedCreateWithoutBillingEventsInput>;
    where?: Prisma.UserWhereInput;
};
export type UserUpdateToOneWithWhereWithoutBillingEventsInput = {
    where?: Prisma.UserWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutBillingEventsInput, Prisma.UserUncheckedUpdateWithoutBillingEventsInput>;
};
export type UserUpdateWithoutBillingEventsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    passwordHash?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumAccountRoleFieldUpdateOperationsInput | $Enums.AccountRole;
    disabled?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    plan?: Prisma.EnumPlanTierFieldUpdateOperationsInput | $Enums.PlanTier;
    subscriptionStatus?: Prisma.EnumSubscriptionStatusFieldUpdateOperationsInput | $Enums.SubscriptionStatus;
    subscriptionEndsAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    sessions?: Prisma.SessionUpdateManyWithoutUserNestedInput;
    projects?: Prisma.ProjectUpdateManyWithoutUserNestedInput;
    lighthouseAnalyses?: Prisma.LighthouseAnalysisUpdateManyWithoutUserNestedInput;
    passwordResetTokens?: Prisma.PasswordResetTokenUpdateManyWithoutUserNestedInput;
    billingCheckouts?: Prisma.BillingCheckoutUpdateManyWithoutUserNestedInput;
};
export type UserUncheckedUpdateWithoutBillingEventsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    passwordHash?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumAccountRoleFieldUpdateOperationsInput | $Enums.AccountRole;
    disabled?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    plan?: Prisma.EnumPlanTierFieldUpdateOperationsInput | $Enums.PlanTier;
    subscriptionStatus?: Prisma.EnumSubscriptionStatusFieldUpdateOperationsInput | $Enums.SubscriptionStatus;
    subscriptionEndsAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    sessions?: Prisma.SessionUncheckedUpdateManyWithoutUserNestedInput;
    projects?: Prisma.ProjectUncheckedUpdateManyWithoutUserNestedInput;
    lighthouseAnalyses?: Prisma.LighthouseAnalysisUncheckedUpdateManyWithoutUserNestedInput;
    passwordResetTokens?: Prisma.PasswordResetTokenUncheckedUpdateManyWithoutUserNestedInput;
    billingCheckouts?: Prisma.BillingCheckoutUncheckedUpdateManyWithoutUserNestedInput;
};
export type UserCreateWithoutLighthouseAnalysesInput = {
    id?: string;
    email: string;
    passwordHash: string;
    role?: $Enums.AccountRole;
    disabled?: boolean;
    plan?: $Enums.PlanTier;
    subscriptionStatus?: $Enums.SubscriptionStatus;
    subscriptionEndsAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    sessions?: Prisma.SessionCreateNestedManyWithoutUserInput;
    projects?: Prisma.ProjectCreateNestedManyWithoutUserInput;
    passwordResetTokens?: Prisma.PasswordResetTokenCreateNestedManyWithoutUserInput;
    billingCheckouts?: Prisma.BillingCheckoutCreateNestedManyWithoutUserInput;
    billingEvents?: Prisma.BillingEventCreateNestedManyWithoutUserInput;
};
export type UserUncheckedCreateWithoutLighthouseAnalysesInput = {
    id?: string;
    email: string;
    passwordHash: string;
    role?: $Enums.AccountRole;
    disabled?: boolean;
    plan?: $Enums.PlanTier;
    subscriptionStatus?: $Enums.SubscriptionStatus;
    subscriptionEndsAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    sessions?: Prisma.SessionUncheckedCreateNestedManyWithoutUserInput;
    projects?: Prisma.ProjectUncheckedCreateNestedManyWithoutUserInput;
    passwordResetTokens?: Prisma.PasswordResetTokenUncheckedCreateNestedManyWithoutUserInput;
    billingCheckouts?: Prisma.BillingCheckoutUncheckedCreateNestedManyWithoutUserInput;
    billingEvents?: Prisma.BillingEventUncheckedCreateNestedManyWithoutUserInput;
};
export type UserCreateOrConnectWithoutLighthouseAnalysesInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutLighthouseAnalysesInput, Prisma.UserUncheckedCreateWithoutLighthouseAnalysesInput>;
};
export type UserUpsertWithoutLighthouseAnalysesInput = {
    update: Prisma.XOR<Prisma.UserUpdateWithoutLighthouseAnalysesInput, Prisma.UserUncheckedUpdateWithoutLighthouseAnalysesInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutLighthouseAnalysesInput, Prisma.UserUncheckedCreateWithoutLighthouseAnalysesInput>;
    where?: Prisma.UserWhereInput;
};
export type UserUpdateToOneWithWhereWithoutLighthouseAnalysesInput = {
    where?: Prisma.UserWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutLighthouseAnalysesInput, Prisma.UserUncheckedUpdateWithoutLighthouseAnalysesInput>;
};
export type UserUpdateWithoutLighthouseAnalysesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    passwordHash?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumAccountRoleFieldUpdateOperationsInput | $Enums.AccountRole;
    disabled?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    plan?: Prisma.EnumPlanTierFieldUpdateOperationsInput | $Enums.PlanTier;
    subscriptionStatus?: Prisma.EnumSubscriptionStatusFieldUpdateOperationsInput | $Enums.SubscriptionStatus;
    subscriptionEndsAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    sessions?: Prisma.SessionUpdateManyWithoutUserNestedInput;
    projects?: Prisma.ProjectUpdateManyWithoutUserNestedInput;
    passwordResetTokens?: Prisma.PasswordResetTokenUpdateManyWithoutUserNestedInput;
    billingCheckouts?: Prisma.BillingCheckoutUpdateManyWithoutUserNestedInput;
    billingEvents?: Prisma.BillingEventUpdateManyWithoutUserNestedInput;
};
export type UserUncheckedUpdateWithoutLighthouseAnalysesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    passwordHash?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumAccountRoleFieldUpdateOperationsInput | $Enums.AccountRole;
    disabled?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    plan?: Prisma.EnumPlanTierFieldUpdateOperationsInput | $Enums.PlanTier;
    subscriptionStatus?: Prisma.EnumSubscriptionStatusFieldUpdateOperationsInput | $Enums.SubscriptionStatus;
    subscriptionEndsAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    sessions?: Prisma.SessionUncheckedUpdateManyWithoutUserNestedInput;
    projects?: Prisma.ProjectUncheckedUpdateManyWithoutUserNestedInput;
    passwordResetTokens?: Prisma.PasswordResetTokenUncheckedUpdateManyWithoutUserNestedInput;
    billingCheckouts?: Prisma.BillingCheckoutUncheckedUpdateManyWithoutUserNestedInput;
    billingEvents?: Prisma.BillingEventUncheckedUpdateManyWithoutUserNestedInput;
};
export type UserCreateWithoutSessionsInput = {
    id?: string;
    email: string;
    passwordHash: string;
    role?: $Enums.AccountRole;
    disabled?: boolean;
    plan?: $Enums.PlanTier;
    subscriptionStatus?: $Enums.SubscriptionStatus;
    subscriptionEndsAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    projects?: Prisma.ProjectCreateNestedManyWithoutUserInput;
    lighthouseAnalyses?: Prisma.LighthouseAnalysisCreateNestedManyWithoutUserInput;
    passwordResetTokens?: Prisma.PasswordResetTokenCreateNestedManyWithoutUserInput;
    billingCheckouts?: Prisma.BillingCheckoutCreateNestedManyWithoutUserInput;
    billingEvents?: Prisma.BillingEventCreateNestedManyWithoutUserInput;
};
export type UserUncheckedCreateWithoutSessionsInput = {
    id?: string;
    email: string;
    passwordHash: string;
    role?: $Enums.AccountRole;
    disabled?: boolean;
    plan?: $Enums.PlanTier;
    subscriptionStatus?: $Enums.SubscriptionStatus;
    subscriptionEndsAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    projects?: Prisma.ProjectUncheckedCreateNestedManyWithoutUserInput;
    lighthouseAnalyses?: Prisma.LighthouseAnalysisUncheckedCreateNestedManyWithoutUserInput;
    passwordResetTokens?: Prisma.PasswordResetTokenUncheckedCreateNestedManyWithoutUserInput;
    billingCheckouts?: Prisma.BillingCheckoutUncheckedCreateNestedManyWithoutUserInput;
    billingEvents?: Prisma.BillingEventUncheckedCreateNestedManyWithoutUserInput;
};
export type UserCreateOrConnectWithoutSessionsInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutSessionsInput, Prisma.UserUncheckedCreateWithoutSessionsInput>;
};
export type UserUpsertWithoutSessionsInput = {
    update: Prisma.XOR<Prisma.UserUpdateWithoutSessionsInput, Prisma.UserUncheckedUpdateWithoutSessionsInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutSessionsInput, Prisma.UserUncheckedCreateWithoutSessionsInput>;
    where?: Prisma.UserWhereInput;
};
export type UserUpdateToOneWithWhereWithoutSessionsInput = {
    where?: Prisma.UserWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutSessionsInput, Prisma.UserUncheckedUpdateWithoutSessionsInput>;
};
export type UserUpdateWithoutSessionsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    passwordHash?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumAccountRoleFieldUpdateOperationsInput | $Enums.AccountRole;
    disabled?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    plan?: Prisma.EnumPlanTierFieldUpdateOperationsInput | $Enums.PlanTier;
    subscriptionStatus?: Prisma.EnumSubscriptionStatusFieldUpdateOperationsInput | $Enums.SubscriptionStatus;
    subscriptionEndsAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    projects?: Prisma.ProjectUpdateManyWithoutUserNestedInput;
    lighthouseAnalyses?: Prisma.LighthouseAnalysisUpdateManyWithoutUserNestedInput;
    passwordResetTokens?: Prisma.PasswordResetTokenUpdateManyWithoutUserNestedInput;
    billingCheckouts?: Prisma.BillingCheckoutUpdateManyWithoutUserNestedInput;
    billingEvents?: Prisma.BillingEventUpdateManyWithoutUserNestedInput;
};
export type UserUncheckedUpdateWithoutSessionsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    passwordHash?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumAccountRoleFieldUpdateOperationsInput | $Enums.AccountRole;
    disabled?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    plan?: Prisma.EnumPlanTierFieldUpdateOperationsInput | $Enums.PlanTier;
    subscriptionStatus?: Prisma.EnumSubscriptionStatusFieldUpdateOperationsInput | $Enums.SubscriptionStatus;
    subscriptionEndsAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    projects?: Prisma.ProjectUncheckedUpdateManyWithoutUserNestedInput;
    lighthouseAnalyses?: Prisma.LighthouseAnalysisUncheckedUpdateManyWithoutUserNestedInput;
    passwordResetTokens?: Prisma.PasswordResetTokenUncheckedUpdateManyWithoutUserNestedInput;
    billingCheckouts?: Prisma.BillingCheckoutUncheckedUpdateManyWithoutUserNestedInput;
    billingEvents?: Prisma.BillingEventUncheckedUpdateManyWithoutUserNestedInput;
};
export type UserCreateWithoutProjectsInput = {
    id?: string;
    email: string;
    passwordHash: string;
    role?: $Enums.AccountRole;
    disabled?: boolean;
    plan?: $Enums.PlanTier;
    subscriptionStatus?: $Enums.SubscriptionStatus;
    subscriptionEndsAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    sessions?: Prisma.SessionCreateNestedManyWithoutUserInput;
    lighthouseAnalyses?: Prisma.LighthouseAnalysisCreateNestedManyWithoutUserInput;
    passwordResetTokens?: Prisma.PasswordResetTokenCreateNestedManyWithoutUserInput;
    billingCheckouts?: Prisma.BillingCheckoutCreateNestedManyWithoutUserInput;
    billingEvents?: Prisma.BillingEventCreateNestedManyWithoutUserInput;
};
export type UserUncheckedCreateWithoutProjectsInput = {
    id?: string;
    email: string;
    passwordHash: string;
    role?: $Enums.AccountRole;
    disabled?: boolean;
    plan?: $Enums.PlanTier;
    subscriptionStatus?: $Enums.SubscriptionStatus;
    subscriptionEndsAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    sessions?: Prisma.SessionUncheckedCreateNestedManyWithoutUserInput;
    lighthouseAnalyses?: Prisma.LighthouseAnalysisUncheckedCreateNestedManyWithoutUserInput;
    passwordResetTokens?: Prisma.PasswordResetTokenUncheckedCreateNestedManyWithoutUserInput;
    billingCheckouts?: Prisma.BillingCheckoutUncheckedCreateNestedManyWithoutUserInput;
    billingEvents?: Prisma.BillingEventUncheckedCreateNestedManyWithoutUserInput;
};
export type UserCreateOrConnectWithoutProjectsInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutProjectsInput, Prisma.UserUncheckedCreateWithoutProjectsInput>;
};
export type UserUpsertWithoutProjectsInput = {
    update: Prisma.XOR<Prisma.UserUpdateWithoutProjectsInput, Prisma.UserUncheckedUpdateWithoutProjectsInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutProjectsInput, Prisma.UserUncheckedCreateWithoutProjectsInput>;
    where?: Prisma.UserWhereInput;
};
export type UserUpdateToOneWithWhereWithoutProjectsInput = {
    where?: Prisma.UserWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutProjectsInput, Prisma.UserUncheckedUpdateWithoutProjectsInput>;
};
export type UserUpdateWithoutProjectsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    passwordHash?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumAccountRoleFieldUpdateOperationsInput | $Enums.AccountRole;
    disabled?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    plan?: Prisma.EnumPlanTierFieldUpdateOperationsInput | $Enums.PlanTier;
    subscriptionStatus?: Prisma.EnumSubscriptionStatusFieldUpdateOperationsInput | $Enums.SubscriptionStatus;
    subscriptionEndsAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    sessions?: Prisma.SessionUpdateManyWithoutUserNestedInput;
    lighthouseAnalyses?: Prisma.LighthouseAnalysisUpdateManyWithoutUserNestedInput;
    passwordResetTokens?: Prisma.PasswordResetTokenUpdateManyWithoutUserNestedInput;
    billingCheckouts?: Prisma.BillingCheckoutUpdateManyWithoutUserNestedInput;
    billingEvents?: Prisma.BillingEventUpdateManyWithoutUserNestedInput;
};
export type UserUncheckedUpdateWithoutProjectsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    passwordHash?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumAccountRoleFieldUpdateOperationsInput | $Enums.AccountRole;
    disabled?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    plan?: Prisma.EnumPlanTierFieldUpdateOperationsInput | $Enums.PlanTier;
    subscriptionStatus?: Prisma.EnumSubscriptionStatusFieldUpdateOperationsInput | $Enums.SubscriptionStatus;
    subscriptionEndsAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    sessions?: Prisma.SessionUncheckedUpdateManyWithoutUserNestedInput;
    lighthouseAnalyses?: Prisma.LighthouseAnalysisUncheckedUpdateManyWithoutUserNestedInput;
    passwordResetTokens?: Prisma.PasswordResetTokenUncheckedUpdateManyWithoutUserNestedInput;
    billingCheckouts?: Prisma.BillingCheckoutUncheckedUpdateManyWithoutUserNestedInput;
    billingEvents?: Prisma.BillingEventUncheckedUpdateManyWithoutUserNestedInput;
};
export type UserCountOutputType = {
    sessions: number;
    projects: number;
    lighthouseAnalyses: number;
    passwordResetTokens: number;
    billingCheckouts: number;
    billingEvents: number;
};
export type UserCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    sessions?: boolean | UserCountOutputTypeCountSessionsArgs;
    projects?: boolean | UserCountOutputTypeCountProjectsArgs;
    lighthouseAnalyses?: boolean | UserCountOutputTypeCountLighthouseAnalysesArgs;
    passwordResetTokens?: boolean | UserCountOutputTypeCountPasswordResetTokensArgs;
    billingCheckouts?: boolean | UserCountOutputTypeCountBillingCheckoutsArgs;
    billingEvents?: boolean | UserCountOutputTypeCountBillingEventsArgs;
};
export type UserCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserCountOutputTypeSelect<ExtArgs> | null;
};
export type UserCountOutputTypeCountSessionsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SessionWhereInput;
};
export type UserCountOutputTypeCountProjectsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ProjectWhereInput;
};
export type UserCountOutputTypeCountLighthouseAnalysesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.LighthouseAnalysisWhereInput;
};
export type UserCountOutputTypeCountPasswordResetTokensArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PasswordResetTokenWhereInput;
};
export type UserCountOutputTypeCountBillingCheckoutsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.BillingCheckoutWhereInput;
};
export type UserCountOutputTypeCountBillingEventsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.BillingEventWhereInput;
};
export type UserSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    email?: boolean;
    passwordHash?: boolean;
    role?: boolean;
    disabled?: boolean;
    plan?: boolean;
    subscriptionStatus?: boolean;
    subscriptionEndsAt?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    sessions?: boolean | Prisma.User$sessionsArgs<ExtArgs>;
    projects?: boolean | Prisma.User$projectsArgs<ExtArgs>;
    lighthouseAnalyses?: boolean | Prisma.User$lighthouseAnalysesArgs<ExtArgs>;
    passwordResetTokens?: boolean | Prisma.User$passwordResetTokensArgs<ExtArgs>;
    billingCheckouts?: boolean | Prisma.User$billingCheckoutsArgs<ExtArgs>;
    billingEvents?: boolean | Prisma.User$billingEventsArgs<ExtArgs>;
    _count?: boolean | Prisma.UserCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["user"]>;
export type UserSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    email?: boolean;
    passwordHash?: boolean;
    role?: boolean;
    disabled?: boolean;
    plan?: boolean;
    subscriptionStatus?: boolean;
    subscriptionEndsAt?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
}, ExtArgs["result"]["user"]>;
export type UserSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    email?: boolean;
    passwordHash?: boolean;
    role?: boolean;
    disabled?: boolean;
    plan?: boolean;
    subscriptionStatus?: boolean;
    subscriptionEndsAt?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
}, ExtArgs["result"]["user"]>;
export type UserSelectScalar = {
    id?: boolean;
    email?: boolean;
    passwordHash?: boolean;
    role?: boolean;
    disabled?: boolean;
    plan?: boolean;
    subscriptionStatus?: boolean;
    subscriptionEndsAt?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type UserOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "email" | "passwordHash" | "role" | "disabled" | "plan" | "subscriptionStatus" | "subscriptionEndsAt" | "createdAt" | "updatedAt", ExtArgs["result"]["user"]>;
export type UserInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    sessions?: boolean | Prisma.User$sessionsArgs<ExtArgs>;
    projects?: boolean | Prisma.User$projectsArgs<ExtArgs>;
    lighthouseAnalyses?: boolean | Prisma.User$lighthouseAnalysesArgs<ExtArgs>;
    passwordResetTokens?: boolean | Prisma.User$passwordResetTokensArgs<ExtArgs>;
    billingCheckouts?: boolean | Prisma.User$billingCheckoutsArgs<ExtArgs>;
    billingEvents?: boolean | Prisma.User$billingEventsArgs<ExtArgs>;
    _count?: boolean | Prisma.UserCountOutputTypeDefaultArgs<ExtArgs>;
};
export type UserIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type UserIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type $UserPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "User";
    objects: {
        sessions: Prisma.$SessionPayload<ExtArgs>[];
        projects: Prisma.$ProjectPayload<ExtArgs>[];
        lighthouseAnalyses: Prisma.$LighthouseAnalysisPayload<ExtArgs>[];
        passwordResetTokens: Prisma.$PasswordResetTokenPayload<ExtArgs>[];
        billingCheckouts: Prisma.$BillingCheckoutPayload<ExtArgs>[];
        billingEvents: Prisma.$BillingEventPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        email: string;
        passwordHash: string;
        role: $Enums.AccountRole;
        disabled: boolean;
        plan: $Enums.PlanTier;
        subscriptionStatus: $Enums.SubscriptionStatus;
        subscriptionEndsAt: Date | null;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["user"]>;
    composites: {};
};
export type UserGetPayload<S extends boolean | null | undefined | UserDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$UserPayload, S>;
export type UserCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<UserFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: UserCountAggregateInputType | true;
};
export interface UserDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['User'];
        meta: {
            name: 'User';
        };
    };
    findUnique<T extends UserFindUniqueArgs>(args: Prisma.SelectSubset<T, UserFindUniqueArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends UserFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, UserFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends UserFindFirstArgs>(args?: Prisma.SelectSubset<T, UserFindFirstArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends UserFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, UserFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends UserFindManyArgs>(args?: Prisma.SelectSubset<T, UserFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends UserCreateArgs>(args: Prisma.SelectSubset<T, UserCreateArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends UserCreateManyArgs>(args?: Prisma.SelectSubset<T, UserCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends UserCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, UserCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends UserDeleteArgs>(args: Prisma.SelectSubset<T, UserDeleteArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends UserUpdateArgs>(args: Prisma.SelectSubset<T, UserUpdateArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends UserDeleteManyArgs>(args?: Prisma.SelectSubset<T, UserDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends UserUpdateManyArgs>(args: Prisma.SelectSubset<T, UserUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends UserUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, UserUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends UserUpsertArgs>(args: Prisma.SelectSubset<T, UserUpsertArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends UserCountArgs>(args?: Prisma.Subset<T, UserCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], UserCountAggregateOutputType> : number>;
    aggregate<T extends UserAggregateArgs>(args: Prisma.Subset<T, UserAggregateArgs>): Prisma.PrismaPromise<GetUserAggregateType<T>>;
    groupBy<T extends UserGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: UserGroupByArgs['orderBy'];
    } : {
        orderBy?: UserGroupByArgs['orderBy'];
    }, OrderFields extends Prisma.ExcludeUnderscoreKeys<Prisma.Keys<Prisma.MaybeTupleToUnion<T['orderBy']>>>, ByFields extends Prisma.MaybeTupleToUnion<T['by']>, ByValid extends Prisma.Has<ByFields, OrderFields>, HavingFields extends Prisma.GetHavingFields<T['having']>, HavingValid extends Prisma.Has<ByFields, HavingFields>, ByEmpty extends T['by'] extends never[] ? Prisma.True : Prisma.False, InputErrors extends ByEmpty extends Prisma.True ? `Error: "by" must not be empty.` : HavingValid extends Prisma.False ? {
        [P in HavingFields]: P extends ByFields ? never : P extends string ? `Error: Field "${P}" used in "having" needs to be provided in "by".` : [
            Error,
            'Field ',
            P,
            ` in "having" needs to be provided in "by"`
        ];
    }[HavingFields] : 'take' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "take", you also need to provide "orderBy"' : 'skip' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "skip", you also need to provide "orderBy"' : ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, UserGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUserGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: UserFieldRefs;
}
export interface Prisma__UserClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    sessions<T extends Prisma.User$sessionsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$sessionsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SessionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    projects<T extends Prisma.User$projectsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$projectsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ProjectPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    lighthouseAnalyses<T extends Prisma.User$lighthouseAnalysesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$lighthouseAnalysesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$LighthouseAnalysisPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    passwordResetTokens<T extends Prisma.User$passwordResetTokensArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$passwordResetTokensArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PasswordResetTokenPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    billingCheckouts<T extends Prisma.User$billingCheckoutsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$billingCheckoutsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$BillingCheckoutPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    billingEvents<T extends Prisma.User$billingEventsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$billingEventsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$BillingEventPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface UserFieldRefs {
    readonly id: Prisma.FieldRef<"User", 'String'>;
    readonly email: Prisma.FieldRef<"User", 'String'>;
    readonly passwordHash: Prisma.FieldRef<"User", 'String'>;
    readonly role: Prisma.FieldRef<"User", 'AccountRole'>;
    readonly disabled: Prisma.FieldRef<"User", 'Boolean'>;
    readonly plan: Prisma.FieldRef<"User", 'PlanTier'>;
    readonly subscriptionStatus: Prisma.FieldRef<"User", 'SubscriptionStatus'>;
    readonly subscriptionEndsAt: Prisma.FieldRef<"User", 'DateTime'>;
    readonly createdAt: Prisma.FieldRef<"User", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"User", 'DateTime'>;
}
export type UserFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserSelect<ExtArgs> | null;
    omit?: Prisma.UserOmit<ExtArgs> | null;
    include?: Prisma.UserInclude<ExtArgs> | null;
    where: Prisma.UserWhereUniqueInput;
};
export type UserFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserSelect<ExtArgs> | null;
    omit?: Prisma.UserOmit<ExtArgs> | null;
    include?: Prisma.UserInclude<ExtArgs> | null;
    where: Prisma.UserWhereUniqueInput;
};
export type UserFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserSelect<ExtArgs> | null;
    omit?: Prisma.UserOmit<ExtArgs> | null;
    include?: Prisma.UserInclude<ExtArgs> | null;
    where?: Prisma.UserWhereInput;
    orderBy?: Prisma.UserOrderByWithRelationInput | Prisma.UserOrderByWithRelationInput[];
    cursor?: Prisma.UserWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.UserScalarFieldEnum | Prisma.UserScalarFieldEnum[];
};
export type UserFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserSelect<ExtArgs> | null;
    omit?: Prisma.UserOmit<ExtArgs> | null;
    include?: Prisma.UserInclude<ExtArgs> | null;
    where?: Prisma.UserWhereInput;
    orderBy?: Prisma.UserOrderByWithRelationInput | Prisma.UserOrderByWithRelationInput[];
    cursor?: Prisma.UserWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.UserScalarFieldEnum | Prisma.UserScalarFieldEnum[];
};
export type UserFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserSelect<ExtArgs> | null;
    omit?: Prisma.UserOmit<ExtArgs> | null;
    include?: Prisma.UserInclude<ExtArgs> | null;
    where?: Prisma.UserWhereInput;
    orderBy?: Prisma.UserOrderByWithRelationInput | Prisma.UserOrderByWithRelationInput[];
    cursor?: Prisma.UserWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.UserScalarFieldEnum | Prisma.UserScalarFieldEnum[];
};
export type UserCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserSelect<ExtArgs> | null;
    omit?: Prisma.UserOmit<ExtArgs> | null;
    include?: Prisma.UserInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.UserCreateInput, Prisma.UserUncheckedCreateInput>;
};
export type UserCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.UserCreateManyInput | Prisma.UserCreateManyInput[];
    skipDuplicates?: boolean;
};
export type UserCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.UserOmit<ExtArgs> | null;
    data: Prisma.UserCreateManyInput | Prisma.UserCreateManyInput[];
    skipDuplicates?: boolean;
};
export type UserUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserSelect<ExtArgs> | null;
    omit?: Prisma.UserOmit<ExtArgs> | null;
    include?: Prisma.UserInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.UserUpdateInput, Prisma.UserUncheckedUpdateInput>;
    where: Prisma.UserWhereUniqueInput;
};
export type UserUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.UserUpdateManyMutationInput, Prisma.UserUncheckedUpdateManyInput>;
    where?: Prisma.UserWhereInput;
    limit?: number;
};
export type UserUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.UserOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.UserUpdateManyMutationInput, Prisma.UserUncheckedUpdateManyInput>;
    where?: Prisma.UserWhereInput;
    limit?: number;
};
export type UserUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserSelect<ExtArgs> | null;
    omit?: Prisma.UserOmit<ExtArgs> | null;
    include?: Prisma.UserInclude<ExtArgs> | null;
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateInput, Prisma.UserUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.UserUpdateInput, Prisma.UserUncheckedUpdateInput>;
};
export type UserDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserSelect<ExtArgs> | null;
    omit?: Prisma.UserOmit<ExtArgs> | null;
    include?: Prisma.UserInclude<ExtArgs> | null;
    where: Prisma.UserWhereUniqueInput;
};
export type UserDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.UserWhereInput;
    limit?: number;
};
export type User$sessionsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SessionSelect<ExtArgs> | null;
    omit?: Prisma.SessionOmit<ExtArgs> | null;
    include?: Prisma.SessionInclude<ExtArgs> | null;
    where?: Prisma.SessionWhereInput;
    orderBy?: Prisma.SessionOrderByWithRelationInput | Prisma.SessionOrderByWithRelationInput[];
    cursor?: Prisma.SessionWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.SessionScalarFieldEnum | Prisma.SessionScalarFieldEnum[];
};
export type User$projectsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProjectSelect<ExtArgs> | null;
    omit?: Prisma.ProjectOmit<ExtArgs> | null;
    include?: Prisma.ProjectInclude<ExtArgs> | null;
    where?: Prisma.ProjectWhereInput;
    orderBy?: Prisma.ProjectOrderByWithRelationInput | Prisma.ProjectOrderByWithRelationInput[];
    cursor?: Prisma.ProjectWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ProjectScalarFieldEnum | Prisma.ProjectScalarFieldEnum[];
};
export type User$lighthouseAnalysesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LighthouseAnalysisSelect<ExtArgs> | null;
    omit?: Prisma.LighthouseAnalysisOmit<ExtArgs> | null;
    include?: Prisma.LighthouseAnalysisInclude<ExtArgs> | null;
    where?: Prisma.LighthouseAnalysisWhereInput;
    orderBy?: Prisma.LighthouseAnalysisOrderByWithRelationInput | Prisma.LighthouseAnalysisOrderByWithRelationInput[];
    cursor?: Prisma.LighthouseAnalysisWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.LighthouseAnalysisScalarFieldEnum | Prisma.LighthouseAnalysisScalarFieldEnum[];
};
export type User$passwordResetTokensArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PasswordResetTokenSelect<ExtArgs> | null;
    omit?: Prisma.PasswordResetTokenOmit<ExtArgs> | null;
    include?: Prisma.PasswordResetTokenInclude<ExtArgs> | null;
    where?: Prisma.PasswordResetTokenWhereInput;
    orderBy?: Prisma.PasswordResetTokenOrderByWithRelationInput | Prisma.PasswordResetTokenOrderByWithRelationInput[];
    cursor?: Prisma.PasswordResetTokenWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.PasswordResetTokenScalarFieldEnum | Prisma.PasswordResetTokenScalarFieldEnum[];
};
export type User$billingCheckoutsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BillingCheckoutSelect<ExtArgs> | null;
    omit?: Prisma.BillingCheckoutOmit<ExtArgs> | null;
    include?: Prisma.BillingCheckoutInclude<ExtArgs> | null;
    where?: Prisma.BillingCheckoutWhereInput;
    orderBy?: Prisma.BillingCheckoutOrderByWithRelationInput | Prisma.BillingCheckoutOrderByWithRelationInput[];
    cursor?: Prisma.BillingCheckoutWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.BillingCheckoutScalarFieldEnum | Prisma.BillingCheckoutScalarFieldEnum[];
};
export type User$billingEventsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BillingEventSelect<ExtArgs> | null;
    omit?: Prisma.BillingEventOmit<ExtArgs> | null;
    include?: Prisma.BillingEventInclude<ExtArgs> | null;
    where?: Prisma.BillingEventWhereInput;
    orderBy?: Prisma.BillingEventOrderByWithRelationInput | Prisma.BillingEventOrderByWithRelationInput[];
    cursor?: Prisma.BillingEventWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.BillingEventScalarFieldEnum | Prisma.BillingEventScalarFieldEnum[];
};
export type UserDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserSelect<ExtArgs> | null;
    omit?: Prisma.UserOmit<ExtArgs> | null;
    include?: Prisma.UserInclude<ExtArgs> | null;
};
