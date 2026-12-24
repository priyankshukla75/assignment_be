import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
export type BillingCheckoutModel = runtime.Types.Result.DefaultSelection<Prisma.$BillingCheckoutPayload>;
export type AggregateBillingCheckout = {
    _count: BillingCheckoutCountAggregateOutputType | null;
    _min: BillingCheckoutMinAggregateOutputType | null;
    _max: BillingCheckoutMaxAggregateOutputType | null;
};
export type BillingCheckoutMinAggregateOutputType = {
    id: string | null;
    userId: string | null;
    plan: $Enums.PlanTier | null;
    status: $Enums.BillingCheckoutStatus | null;
    expiresAt: Date | null;
    createdAt: Date | null;
    paidAt: Date | null;
};
export type BillingCheckoutMaxAggregateOutputType = {
    id: string | null;
    userId: string | null;
    plan: $Enums.PlanTier | null;
    status: $Enums.BillingCheckoutStatus | null;
    expiresAt: Date | null;
    createdAt: Date | null;
    paidAt: Date | null;
};
export type BillingCheckoutCountAggregateOutputType = {
    id: number;
    userId: number;
    plan: number;
    status: number;
    expiresAt: number;
    createdAt: number;
    paidAt: number;
    _all: number;
};
export type BillingCheckoutMinAggregateInputType = {
    id?: true;
    userId?: true;
    plan?: true;
    status?: true;
    expiresAt?: true;
    createdAt?: true;
    paidAt?: true;
};
export type BillingCheckoutMaxAggregateInputType = {
    id?: true;
    userId?: true;
    plan?: true;
    status?: true;
    expiresAt?: true;
    createdAt?: true;
    paidAt?: true;
};
export type BillingCheckoutCountAggregateInputType = {
    id?: true;
    userId?: true;
    plan?: true;
    status?: true;
    expiresAt?: true;
    createdAt?: true;
    paidAt?: true;
    _all?: true;
};
export type BillingCheckoutAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.BillingCheckoutWhereInput;
    orderBy?: Prisma.BillingCheckoutOrderByWithRelationInput | Prisma.BillingCheckoutOrderByWithRelationInput[];
    cursor?: Prisma.BillingCheckoutWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | BillingCheckoutCountAggregateInputType;
    _min?: BillingCheckoutMinAggregateInputType;
    _max?: BillingCheckoutMaxAggregateInputType;
};
export type GetBillingCheckoutAggregateType<T extends BillingCheckoutAggregateArgs> = {
    [P in keyof T & keyof AggregateBillingCheckout]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateBillingCheckout[P]> : Prisma.GetScalarType<T[P], AggregateBillingCheckout[P]>;
};
export type BillingCheckoutGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.BillingCheckoutWhereInput;
    orderBy?: Prisma.BillingCheckoutOrderByWithAggregationInput | Prisma.BillingCheckoutOrderByWithAggregationInput[];
    by: Prisma.BillingCheckoutScalarFieldEnum[] | Prisma.BillingCheckoutScalarFieldEnum;
    having?: Prisma.BillingCheckoutScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: BillingCheckoutCountAggregateInputType | true;
    _min?: BillingCheckoutMinAggregateInputType;
    _max?: BillingCheckoutMaxAggregateInputType;
};
export type BillingCheckoutGroupByOutputType = {
    id: string;
    userId: string;
    plan: $Enums.PlanTier;
    status: $Enums.BillingCheckoutStatus;
    expiresAt: Date;
    createdAt: Date;
    paidAt: Date | null;
    _count: BillingCheckoutCountAggregateOutputType | null;
    _min: BillingCheckoutMinAggregateOutputType | null;
    _max: BillingCheckoutMaxAggregateOutputType | null;
};
export type GetBillingCheckoutGroupByPayload<T extends BillingCheckoutGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<BillingCheckoutGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof BillingCheckoutGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], BillingCheckoutGroupByOutputType[P]> : Prisma.GetScalarType<T[P], BillingCheckoutGroupByOutputType[P]>;
}>>;
export type BillingCheckoutWhereInput = {
    AND?: Prisma.BillingCheckoutWhereInput | Prisma.BillingCheckoutWhereInput[];
    OR?: Prisma.BillingCheckoutWhereInput[];
    NOT?: Prisma.BillingCheckoutWhereInput | Prisma.BillingCheckoutWhereInput[];
    id?: Prisma.StringFilter<"BillingCheckout"> | string;
    userId?: Prisma.StringFilter<"BillingCheckout"> | string;
    plan?: Prisma.EnumPlanTierFilter<"BillingCheckout"> | $Enums.PlanTier;
    status?: Prisma.EnumBillingCheckoutStatusFilter<"BillingCheckout"> | $Enums.BillingCheckoutStatus;
    expiresAt?: Prisma.DateTimeFilter<"BillingCheckout"> | Date | string;
    createdAt?: Prisma.DateTimeFilter<"BillingCheckout"> | Date | string;
    paidAt?: Prisma.DateTimeNullableFilter<"BillingCheckout"> | Date | string | null;
    user?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
};
export type BillingCheckoutOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    plan?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    expiresAt?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    paidAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    user?: Prisma.UserOrderByWithRelationInput;
};
export type BillingCheckoutWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.BillingCheckoutWhereInput | Prisma.BillingCheckoutWhereInput[];
    OR?: Prisma.BillingCheckoutWhereInput[];
    NOT?: Prisma.BillingCheckoutWhereInput | Prisma.BillingCheckoutWhereInput[];
    userId?: Prisma.StringFilter<"BillingCheckout"> | string;
    plan?: Prisma.EnumPlanTierFilter<"BillingCheckout"> | $Enums.PlanTier;
    status?: Prisma.EnumBillingCheckoutStatusFilter<"BillingCheckout"> | $Enums.BillingCheckoutStatus;
    expiresAt?: Prisma.DateTimeFilter<"BillingCheckout"> | Date | string;
    createdAt?: Prisma.DateTimeFilter<"BillingCheckout"> | Date | string;
    paidAt?: Prisma.DateTimeNullableFilter<"BillingCheckout"> | Date | string | null;
    user?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
}, "id">;
export type BillingCheckoutOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    plan?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    expiresAt?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    paidAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.BillingCheckoutCountOrderByAggregateInput;
    _max?: Prisma.BillingCheckoutMaxOrderByAggregateInput;
    _min?: Prisma.BillingCheckoutMinOrderByAggregateInput;
};
export type BillingCheckoutScalarWhereWithAggregatesInput = {
    AND?: Prisma.BillingCheckoutScalarWhereWithAggregatesInput | Prisma.BillingCheckoutScalarWhereWithAggregatesInput[];
    OR?: Prisma.BillingCheckoutScalarWhereWithAggregatesInput[];
    NOT?: Prisma.BillingCheckoutScalarWhereWithAggregatesInput | Prisma.BillingCheckoutScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"BillingCheckout"> | string;
    userId?: Prisma.StringWithAggregatesFilter<"BillingCheckout"> | string;
    plan?: Prisma.EnumPlanTierWithAggregatesFilter<"BillingCheckout"> | $Enums.PlanTier;
    status?: Prisma.EnumBillingCheckoutStatusWithAggregatesFilter<"BillingCheckout"> | $Enums.BillingCheckoutStatus;
    expiresAt?: Prisma.DateTimeWithAggregatesFilter<"BillingCheckout"> | Date | string;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"BillingCheckout"> | Date | string;
    paidAt?: Prisma.DateTimeNullableWithAggregatesFilter<"BillingCheckout"> | Date | string | null;
};
export type BillingCheckoutCreateInput = {
    id?: string;
    plan: $Enums.PlanTier;
    status?: $Enums.BillingCheckoutStatus;
    expiresAt: Date | string;
    createdAt?: Date | string;
    paidAt?: Date | string | null;
    user: Prisma.UserCreateNestedOneWithoutBillingCheckoutsInput;
};
export type BillingCheckoutUncheckedCreateInput = {
    id?: string;
    userId: string;
    plan: $Enums.PlanTier;
    status?: $Enums.BillingCheckoutStatus;
    expiresAt: Date | string;
    createdAt?: Date | string;
    paidAt?: Date | string | null;
};
export type BillingCheckoutUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    plan?: Prisma.EnumPlanTierFieldUpdateOperationsInput | $Enums.PlanTier;
    status?: Prisma.EnumBillingCheckoutStatusFieldUpdateOperationsInput | $Enums.BillingCheckoutStatus;
    expiresAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    paidAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    user?: Prisma.UserUpdateOneRequiredWithoutBillingCheckoutsNestedInput;
};
export type BillingCheckoutUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    plan?: Prisma.EnumPlanTierFieldUpdateOperationsInput | $Enums.PlanTier;
    status?: Prisma.EnumBillingCheckoutStatusFieldUpdateOperationsInput | $Enums.BillingCheckoutStatus;
    expiresAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    paidAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type BillingCheckoutCreateManyInput = {
    id?: string;
    userId: string;
    plan: $Enums.PlanTier;
    status?: $Enums.BillingCheckoutStatus;
    expiresAt: Date | string;
    createdAt?: Date | string;
    paidAt?: Date | string | null;
};
export type BillingCheckoutUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    plan?: Prisma.EnumPlanTierFieldUpdateOperationsInput | $Enums.PlanTier;
    status?: Prisma.EnumBillingCheckoutStatusFieldUpdateOperationsInput | $Enums.BillingCheckoutStatus;
    expiresAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    paidAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type BillingCheckoutUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    plan?: Prisma.EnumPlanTierFieldUpdateOperationsInput | $Enums.PlanTier;
    status?: Prisma.EnumBillingCheckoutStatusFieldUpdateOperationsInput | $Enums.BillingCheckoutStatus;
    expiresAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    paidAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type BillingCheckoutListRelationFilter = {
    every?: Prisma.BillingCheckoutWhereInput;
    some?: Prisma.BillingCheckoutWhereInput;
    none?: Prisma.BillingCheckoutWhereInput;
};
export type BillingCheckoutOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type BillingCheckoutCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    plan?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    expiresAt?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    paidAt?: Prisma.SortOrder;
};
export type BillingCheckoutMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    plan?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    expiresAt?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    paidAt?: Prisma.SortOrder;
};
export type BillingCheckoutMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    plan?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    expiresAt?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    paidAt?: Prisma.SortOrder;
};
export type BillingCheckoutCreateNestedManyWithoutUserInput = {
    create?: Prisma.XOR<Prisma.BillingCheckoutCreateWithoutUserInput, Prisma.BillingCheckoutUncheckedCreateWithoutUserInput> | Prisma.BillingCheckoutCreateWithoutUserInput[] | Prisma.BillingCheckoutUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.BillingCheckoutCreateOrConnectWithoutUserInput | Prisma.BillingCheckoutCreateOrConnectWithoutUserInput[];
    createMany?: Prisma.BillingCheckoutCreateManyUserInputEnvelope;
    connect?: Prisma.BillingCheckoutWhereUniqueInput | Prisma.BillingCheckoutWhereUniqueInput[];
};
export type BillingCheckoutUncheckedCreateNestedManyWithoutUserInput = {
    create?: Prisma.XOR<Prisma.BillingCheckoutCreateWithoutUserInput, Prisma.BillingCheckoutUncheckedCreateWithoutUserInput> | Prisma.BillingCheckoutCreateWithoutUserInput[] | Prisma.BillingCheckoutUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.BillingCheckoutCreateOrConnectWithoutUserInput | Prisma.BillingCheckoutCreateOrConnectWithoutUserInput[];
    createMany?: Prisma.BillingCheckoutCreateManyUserInputEnvelope;
    connect?: Prisma.BillingCheckoutWhereUniqueInput | Prisma.BillingCheckoutWhereUniqueInput[];
};
export type BillingCheckoutUpdateManyWithoutUserNestedInput = {
    create?: Prisma.XOR<Prisma.BillingCheckoutCreateWithoutUserInput, Prisma.BillingCheckoutUncheckedCreateWithoutUserInput> | Prisma.BillingCheckoutCreateWithoutUserInput[] | Prisma.BillingCheckoutUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.BillingCheckoutCreateOrConnectWithoutUserInput | Prisma.BillingCheckoutCreateOrConnectWithoutUserInput[];
    upsert?: Prisma.BillingCheckoutUpsertWithWhereUniqueWithoutUserInput | Prisma.BillingCheckoutUpsertWithWhereUniqueWithoutUserInput[];
    createMany?: Prisma.BillingCheckoutCreateManyUserInputEnvelope;
    set?: Prisma.BillingCheckoutWhereUniqueInput | Prisma.BillingCheckoutWhereUniqueInput[];
    disconnect?: Prisma.BillingCheckoutWhereUniqueInput | Prisma.BillingCheckoutWhereUniqueInput[];
    delete?: Prisma.BillingCheckoutWhereUniqueInput | Prisma.BillingCheckoutWhereUniqueInput[];
    connect?: Prisma.BillingCheckoutWhereUniqueInput | Prisma.BillingCheckoutWhereUniqueInput[];
    update?: Prisma.BillingCheckoutUpdateWithWhereUniqueWithoutUserInput | Prisma.BillingCheckoutUpdateWithWhereUniqueWithoutUserInput[];
    updateMany?: Prisma.BillingCheckoutUpdateManyWithWhereWithoutUserInput | Prisma.BillingCheckoutUpdateManyWithWhereWithoutUserInput[];
    deleteMany?: Prisma.BillingCheckoutScalarWhereInput | Prisma.BillingCheckoutScalarWhereInput[];
};
export type BillingCheckoutUncheckedUpdateManyWithoutUserNestedInput = {
    create?: Prisma.XOR<Prisma.BillingCheckoutCreateWithoutUserInput, Prisma.BillingCheckoutUncheckedCreateWithoutUserInput> | Prisma.BillingCheckoutCreateWithoutUserInput[] | Prisma.BillingCheckoutUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.BillingCheckoutCreateOrConnectWithoutUserInput | Prisma.BillingCheckoutCreateOrConnectWithoutUserInput[];
    upsert?: Prisma.BillingCheckoutUpsertWithWhereUniqueWithoutUserInput | Prisma.BillingCheckoutUpsertWithWhereUniqueWithoutUserInput[];
    createMany?: Prisma.BillingCheckoutCreateManyUserInputEnvelope;
    set?: Prisma.BillingCheckoutWhereUniqueInput | Prisma.BillingCheckoutWhereUniqueInput[];
    disconnect?: Prisma.BillingCheckoutWhereUniqueInput | Prisma.BillingCheckoutWhereUniqueInput[];
    delete?: Prisma.BillingCheckoutWhereUniqueInput | Prisma.BillingCheckoutWhereUniqueInput[];
    connect?: Prisma.BillingCheckoutWhereUniqueInput | Prisma.BillingCheckoutWhereUniqueInput[];
    update?: Prisma.BillingCheckoutUpdateWithWhereUniqueWithoutUserInput | Prisma.BillingCheckoutUpdateWithWhereUniqueWithoutUserInput[];
    updateMany?: Prisma.BillingCheckoutUpdateManyWithWhereWithoutUserInput | Prisma.BillingCheckoutUpdateManyWithWhereWithoutUserInput[];
    deleteMany?: Prisma.BillingCheckoutScalarWhereInput | Prisma.BillingCheckoutScalarWhereInput[];
};
export type EnumBillingCheckoutStatusFieldUpdateOperationsInput = {
    set?: $Enums.BillingCheckoutStatus;
};
export type BillingCheckoutCreateWithoutUserInput = {
    id?: string;
    plan: $Enums.PlanTier;
    status?: $Enums.BillingCheckoutStatus;
    expiresAt: Date | string;
    createdAt?: Date | string;
    paidAt?: Date | string | null;
};
export type BillingCheckoutUncheckedCreateWithoutUserInput = {
    id?: string;
    plan: $Enums.PlanTier;
    status?: $Enums.BillingCheckoutStatus;
    expiresAt: Date | string;
    createdAt?: Date | string;
    paidAt?: Date | string | null;
};
export type BillingCheckoutCreateOrConnectWithoutUserInput = {
    where: Prisma.BillingCheckoutWhereUniqueInput;
    create: Prisma.XOR<Prisma.BillingCheckoutCreateWithoutUserInput, Prisma.BillingCheckoutUncheckedCreateWithoutUserInput>;
};
export type BillingCheckoutCreateManyUserInputEnvelope = {
    data: Prisma.BillingCheckoutCreateManyUserInput | Prisma.BillingCheckoutCreateManyUserInput[];
    skipDuplicates?: boolean;
};
export type BillingCheckoutUpsertWithWhereUniqueWithoutUserInput = {
    where: Prisma.BillingCheckoutWhereUniqueInput;
    update: Prisma.XOR<Prisma.BillingCheckoutUpdateWithoutUserInput, Prisma.BillingCheckoutUncheckedUpdateWithoutUserInput>;
    create: Prisma.XOR<Prisma.BillingCheckoutCreateWithoutUserInput, Prisma.BillingCheckoutUncheckedCreateWithoutUserInput>;
};
export type BillingCheckoutUpdateWithWhereUniqueWithoutUserInput = {
    where: Prisma.BillingCheckoutWhereUniqueInput;
    data: Prisma.XOR<Prisma.BillingCheckoutUpdateWithoutUserInput, Prisma.BillingCheckoutUncheckedUpdateWithoutUserInput>;
};
export type BillingCheckoutUpdateManyWithWhereWithoutUserInput = {
    where: Prisma.BillingCheckoutScalarWhereInput;
    data: Prisma.XOR<Prisma.BillingCheckoutUpdateManyMutationInput, Prisma.BillingCheckoutUncheckedUpdateManyWithoutUserInput>;
};
export type BillingCheckoutScalarWhereInput = {
    AND?: Prisma.BillingCheckoutScalarWhereInput | Prisma.BillingCheckoutScalarWhereInput[];
    OR?: Prisma.BillingCheckoutScalarWhereInput[];
    NOT?: Prisma.BillingCheckoutScalarWhereInput | Prisma.BillingCheckoutScalarWhereInput[];
    id?: Prisma.StringFilter<"BillingCheckout"> | string;
    userId?: Prisma.StringFilter<"BillingCheckout"> | string;
    plan?: Prisma.EnumPlanTierFilter<"BillingCheckout"> | $Enums.PlanTier;
    status?: Prisma.EnumBillingCheckoutStatusFilter<"BillingCheckout"> | $Enums.BillingCheckoutStatus;
    expiresAt?: Prisma.DateTimeFilter<"BillingCheckout"> | Date | string;
    createdAt?: Prisma.DateTimeFilter<"BillingCheckout"> | Date | string;
    paidAt?: Prisma.DateTimeNullableFilter<"BillingCheckout"> | Date | string | null;
};
export type BillingCheckoutCreateManyUserInput = {
    id?: string;
    plan: $Enums.PlanTier;
    status?: $Enums.BillingCheckoutStatus;
    expiresAt: Date | string;
    createdAt?: Date | string;
    paidAt?: Date | string | null;
};
export type BillingCheckoutUpdateWithoutUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    plan?: Prisma.EnumPlanTierFieldUpdateOperationsInput | $Enums.PlanTier;
    status?: Prisma.EnumBillingCheckoutStatusFieldUpdateOperationsInput | $Enums.BillingCheckoutStatus;
    expiresAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    paidAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type BillingCheckoutUncheckedUpdateWithoutUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    plan?: Prisma.EnumPlanTierFieldUpdateOperationsInput | $Enums.PlanTier;
    status?: Prisma.EnumBillingCheckoutStatusFieldUpdateOperationsInput | $Enums.BillingCheckoutStatus;
    expiresAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    paidAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type BillingCheckoutUncheckedUpdateManyWithoutUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    plan?: Prisma.EnumPlanTierFieldUpdateOperationsInput | $Enums.PlanTier;
    status?: Prisma.EnumBillingCheckoutStatusFieldUpdateOperationsInput | $Enums.BillingCheckoutStatus;
    expiresAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    paidAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type BillingCheckoutSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    userId?: boolean;
    plan?: boolean;
    status?: boolean;
    expiresAt?: boolean;
    createdAt?: boolean;
    paidAt?: boolean;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["billingCheckout"]>;
export type BillingCheckoutSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    userId?: boolean;
    plan?: boolean;
    status?: boolean;
    expiresAt?: boolean;
    createdAt?: boolean;
    paidAt?: boolean;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["billingCheckout"]>;
export type BillingCheckoutSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    userId?: boolean;
    plan?: boolean;
    status?: boolean;
    expiresAt?: boolean;
    createdAt?: boolean;
    paidAt?: boolean;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["billingCheckout"]>;
export type BillingCheckoutSelectScalar = {
    id?: boolean;
    userId?: boolean;
    plan?: boolean;
    status?: boolean;
    expiresAt?: boolean;
    createdAt?: boolean;
    paidAt?: boolean;
};
export type BillingCheckoutOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "userId" | "plan" | "status" | "expiresAt" | "createdAt" | "paidAt", ExtArgs["result"]["billingCheckout"]>;
export type BillingCheckoutInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
};
export type BillingCheckoutIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
};
export type BillingCheckoutIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
};
export type $BillingCheckoutPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "BillingCheckout";
    objects: {
        user: Prisma.$UserPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        userId: string;
        plan: $Enums.PlanTier;
        status: $Enums.BillingCheckoutStatus;
        expiresAt: Date;
        createdAt: Date;
        paidAt: Date | null;
    }, ExtArgs["result"]["billingCheckout"]>;
    composites: {};
};
export type BillingCheckoutGetPayload<S extends boolean | null | undefined | BillingCheckoutDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$BillingCheckoutPayload, S>;
export type BillingCheckoutCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<BillingCheckoutFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: BillingCheckoutCountAggregateInputType | true;
};
export interface BillingCheckoutDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['BillingCheckout'];
        meta: {
            name: 'BillingCheckout';
        };
    };
    findUnique<T extends BillingCheckoutFindUniqueArgs>(args: Prisma.SelectSubset<T, BillingCheckoutFindUniqueArgs<ExtArgs>>): Prisma.Prisma__BillingCheckoutClient<runtime.Types.Result.GetResult<Prisma.$BillingCheckoutPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends BillingCheckoutFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, BillingCheckoutFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__BillingCheckoutClient<runtime.Types.Result.GetResult<Prisma.$BillingCheckoutPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends BillingCheckoutFindFirstArgs>(args?: Prisma.SelectSubset<T, BillingCheckoutFindFirstArgs<ExtArgs>>): Prisma.Prisma__BillingCheckoutClient<runtime.Types.Result.GetResult<Prisma.$BillingCheckoutPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends BillingCheckoutFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, BillingCheckoutFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__BillingCheckoutClient<runtime.Types.Result.GetResult<Prisma.$BillingCheckoutPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends BillingCheckoutFindManyArgs>(args?: Prisma.SelectSubset<T, BillingCheckoutFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$BillingCheckoutPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends BillingCheckoutCreateArgs>(args: Prisma.SelectSubset<T, BillingCheckoutCreateArgs<ExtArgs>>): Prisma.Prisma__BillingCheckoutClient<runtime.Types.Result.GetResult<Prisma.$BillingCheckoutPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends BillingCheckoutCreateManyArgs>(args?: Prisma.SelectSubset<T, BillingCheckoutCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends BillingCheckoutCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, BillingCheckoutCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$BillingCheckoutPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends BillingCheckoutDeleteArgs>(args: Prisma.SelectSubset<T, BillingCheckoutDeleteArgs<ExtArgs>>): Prisma.Prisma__BillingCheckoutClient<runtime.Types.Result.GetResult<Prisma.$BillingCheckoutPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends BillingCheckoutUpdateArgs>(args: Prisma.SelectSubset<T, BillingCheckoutUpdateArgs<ExtArgs>>): Prisma.Prisma__BillingCheckoutClient<runtime.Types.Result.GetResult<Prisma.$BillingCheckoutPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends BillingCheckoutDeleteManyArgs>(args?: Prisma.SelectSubset<T, BillingCheckoutDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends BillingCheckoutUpdateManyArgs>(args: Prisma.SelectSubset<T, BillingCheckoutUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends BillingCheckoutUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, BillingCheckoutUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$BillingCheckoutPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends BillingCheckoutUpsertArgs>(args: Prisma.SelectSubset<T, BillingCheckoutUpsertArgs<ExtArgs>>): Prisma.Prisma__BillingCheckoutClient<runtime.Types.Result.GetResult<Prisma.$BillingCheckoutPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends BillingCheckoutCountArgs>(args?: Prisma.Subset<T, BillingCheckoutCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], BillingCheckoutCountAggregateOutputType> : number>;
    aggregate<T extends BillingCheckoutAggregateArgs>(args: Prisma.Subset<T, BillingCheckoutAggregateArgs>): Prisma.PrismaPromise<GetBillingCheckoutAggregateType<T>>;
    groupBy<T extends BillingCheckoutGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: BillingCheckoutGroupByArgs['orderBy'];
    } : {
        orderBy?: BillingCheckoutGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, BillingCheckoutGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetBillingCheckoutGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: BillingCheckoutFieldRefs;
}
export interface Prisma__BillingCheckoutClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    user<T extends Prisma.UserDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.UserDefaultArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface BillingCheckoutFieldRefs {
    readonly id: Prisma.FieldRef<"BillingCheckout", 'String'>;
    readonly userId: Prisma.FieldRef<"BillingCheckout", 'String'>;
    readonly plan: Prisma.FieldRef<"BillingCheckout", 'PlanTier'>;
    readonly status: Prisma.FieldRef<"BillingCheckout", 'BillingCheckoutStatus'>;
    readonly expiresAt: Prisma.FieldRef<"BillingCheckout", 'DateTime'>;
    readonly createdAt: Prisma.FieldRef<"BillingCheckout", 'DateTime'>;
    readonly paidAt: Prisma.FieldRef<"BillingCheckout", 'DateTime'>;
}
export type BillingCheckoutFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BillingCheckoutSelect<ExtArgs> | null;
    omit?: Prisma.BillingCheckoutOmit<ExtArgs> | null;
    include?: Prisma.BillingCheckoutInclude<ExtArgs> | null;
    where: Prisma.BillingCheckoutWhereUniqueInput;
};
export type BillingCheckoutFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BillingCheckoutSelect<ExtArgs> | null;
    omit?: Prisma.BillingCheckoutOmit<ExtArgs> | null;
    include?: Prisma.BillingCheckoutInclude<ExtArgs> | null;
    where: Prisma.BillingCheckoutWhereUniqueInput;
};
export type BillingCheckoutFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type BillingCheckoutFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type BillingCheckoutFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type BillingCheckoutCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BillingCheckoutSelect<ExtArgs> | null;
    omit?: Prisma.BillingCheckoutOmit<ExtArgs> | null;
    include?: Prisma.BillingCheckoutInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.BillingCheckoutCreateInput, Prisma.BillingCheckoutUncheckedCreateInput>;
};
export type BillingCheckoutCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.BillingCheckoutCreateManyInput | Prisma.BillingCheckoutCreateManyInput[];
    skipDuplicates?: boolean;
};
export type BillingCheckoutCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BillingCheckoutSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.BillingCheckoutOmit<ExtArgs> | null;
    data: Prisma.BillingCheckoutCreateManyInput | Prisma.BillingCheckoutCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.BillingCheckoutIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type BillingCheckoutUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BillingCheckoutSelect<ExtArgs> | null;
    omit?: Prisma.BillingCheckoutOmit<ExtArgs> | null;
    include?: Prisma.BillingCheckoutInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.BillingCheckoutUpdateInput, Prisma.BillingCheckoutUncheckedUpdateInput>;
    where: Prisma.BillingCheckoutWhereUniqueInput;
};
export type BillingCheckoutUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.BillingCheckoutUpdateManyMutationInput, Prisma.BillingCheckoutUncheckedUpdateManyInput>;
    where?: Prisma.BillingCheckoutWhereInput;
    limit?: number;
};
export type BillingCheckoutUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BillingCheckoutSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.BillingCheckoutOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.BillingCheckoutUpdateManyMutationInput, Prisma.BillingCheckoutUncheckedUpdateManyInput>;
    where?: Prisma.BillingCheckoutWhereInput;
    limit?: number;
    include?: Prisma.BillingCheckoutIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type BillingCheckoutUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BillingCheckoutSelect<ExtArgs> | null;
    omit?: Prisma.BillingCheckoutOmit<ExtArgs> | null;
    include?: Prisma.BillingCheckoutInclude<ExtArgs> | null;
    where: Prisma.BillingCheckoutWhereUniqueInput;
    create: Prisma.XOR<Prisma.BillingCheckoutCreateInput, Prisma.BillingCheckoutUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.BillingCheckoutUpdateInput, Prisma.BillingCheckoutUncheckedUpdateInput>;
};
export type BillingCheckoutDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BillingCheckoutSelect<ExtArgs> | null;
    omit?: Prisma.BillingCheckoutOmit<ExtArgs> | null;
    include?: Prisma.BillingCheckoutInclude<ExtArgs> | null;
    where: Prisma.BillingCheckoutWhereUniqueInput;
};
export type BillingCheckoutDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.BillingCheckoutWhereInput;
    limit?: number;
};
export type BillingCheckoutDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BillingCheckoutSelect<ExtArgs> | null;
    omit?: Prisma.BillingCheckoutOmit<ExtArgs> | null;
    include?: Prisma.BillingCheckoutInclude<ExtArgs> | null;
};
