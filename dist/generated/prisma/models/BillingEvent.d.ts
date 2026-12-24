import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type BillingEventModel = runtime.Types.Result.DefaultSelection<Prisma.$BillingEventPayload>;
export type AggregateBillingEvent = {
    _count: BillingEventCountAggregateOutputType | null;
    _min: BillingEventMinAggregateOutputType | null;
    _max: BillingEventMaxAggregateOutputType | null;
};
export type BillingEventMinAggregateOutputType = {
    id: string | null;
    userId: string | null;
    providerEventId: string | null;
    eventType: string | null;
    createdAt: Date | null;
};
export type BillingEventMaxAggregateOutputType = {
    id: string | null;
    userId: string | null;
    providerEventId: string | null;
    eventType: string | null;
    createdAt: Date | null;
};
export type BillingEventCountAggregateOutputType = {
    id: number;
    userId: number;
    providerEventId: number;
    eventType: number;
    payload: number;
    createdAt: number;
    _all: number;
};
export type BillingEventMinAggregateInputType = {
    id?: true;
    userId?: true;
    providerEventId?: true;
    eventType?: true;
    createdAt?: true;
};
export type BillingEventMaxAggregateInputType = {
    id?: true;
    userId?: true;
    providerEventId?: true;
    eventType?: true;
    createdAt?: true;
};
export type BillingEventCountAggregateInputType = {
    id?: true;
    userId?: true;
    providerEventId?: true;
    eventType?: true;
    payload?: true;
    createdAt?: true;
    _all?: true;
};
export type BillingEventAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.BillingEventWhereInput;
    orderBy?: Prisma.BillingEventOrderByWithRelationInput | Prisma.BillingEventOrderByWithRelationInput[];
    cursor?: Prisma.BillingEventWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | BillingEventCountAggregateInputType;
    _min?: BillingEventMinAggregateInputType;
    _max?: BillingEventMaxAggregateInputType;
};
export type GetBillingEventAggregateType<T extends BillingEventAggregateArgs> = {
    [P in keyof T & keyof AggregateBillingEvent]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateBillingEvent[P]> : Prisma.GetScalarType<T[P], AggregateBillingEvent[P]>;
};
export type BillingEventGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.BillingEventWhereInput;
    orderBy?: Prisma.BillingEventOrderByWithAggregationInput | Prisma.BillingEventOrderByWithAggregationInput[];
    by: Prisma.BillingEventScalarFieldEnum[] | Prisma.BillingEventScalarFieldEnum;
    having?: Prisma.BillingEventScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: BillingEventCountAggregateInputType | true;
    _min?: BillingEventMinAggregateInputType;
    _max?: BillingEventMaxAggregateInputType;
};
export type BillingEventGroupByOutputType = {
    id: string;
    userId: string;
    providerEventId: string;
    eventType: string;
    payload: runtime.JsonValue;
    createdAt: Date;
    _count: BillingEventCountAggregateOutputType | null;
    _min: BillingEventMinAggregateOutputType | null;
    _max: BillingEventMaxAggregateOutputType | null;
};
export type GetBillingEventGroupByPayload<T extends BillingEventGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<BillingEventGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof BillingEventGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], BillingEventGroupByOutputType[P]> : Prisma.GetScalarType<T[P], BillingEventGroupByOutputType[P]>;
}>>;
export type BillingEventWhereInput = {
    AND?: Prisma.BillingEventWhereInput | Prisma.BillingEventWhereInput[];
    OR?: Prisma.BillingEventWhereInput[];
    NOT?: Prisma.BillingEventWhereInput | Prisma.BillingEventWhereInput[];
    id?: Prisma.StringFilter<"BillingEvent"> | string;
    userId?: Prisma.StringFilter<"BillingEvent"> | string;
    providerEventId?: Prisma.StringFilter<"BillingEvent"> | string;
    eventType?: Prisma.StringFilter<"BillingEvent"> | string;
    payload?: Prisma.JsonFilter<"BillingEvent">;
    createdAt?: Prisma.DateTimeFilter<"BillingEvent"> | Date | string;
    user?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
};
export type BillingEventOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    providerEventId?: Prisma.SortOrder;
    eventType?: Prisma.SortOrder;
    payload?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    user?: Prisma.UserOrderByWithRelationInput;
};
export type BillingEventWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    providerEventId?: string;
    AND?: Prisma.BillingEventWhereInput | Prisma.BillingEventWhereInput[];
    OR?: Prisma.BillingEventWhereInput[];
    NOT?: Prisma.BillingEventWhereInput | Prisma.BillingEventWhereInput[];
    userId?: Prisma.StringFilter<"BillingEvent"> | string;
    eventType?: Prisma.StringFilter<"BillingEvent"> | string;
    payload?: Prisma.JsonFilter<"BillingEvent">;
    createdAt?: Prisma.DateTimeFilter<"BillingEvent"> | Date | string;
    user?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
}, "id" | "providerEventId">;
export type BillingEventOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    providerEventId?: Prisma.SortOrder;
    eventType?: Prisma.SortOrder;
    payload?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    _count?: Prisma.BillingEventCountOrderByAggregateInput;
    _max?: Prisma.BillingEventMaxOrderByAggregateInput;
    _min?: Prisma.BillingEventMinOrderByAggregateInput;
};
export type BillingEventScalarWhereWithAggregatesInput = {
    AND?: Prisma.BillingEventScalarWhereWithAggregatesInput | Prisma.BillingEventScalarWhereWithAggregatesInput[];
    OR?: Prisma.BillingEventScalarWhereWithAggregatesInput[];
    NOT?: Prisma.BillingEventScalarWhereWithAggregatesInput | Prisma.BillingEventScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"BillingEvent"> | string;
    userId?: Prisma.StringWithAggregatesFilter<"BillingEvent"> | string;
    providerEventId?: Prisma.StringWithAggregatesFilter<"BillingEvent"> | string;
    eventType?: Prisma.StringWithAggregatesFilter<"BillingEvent"> | string;
    payload?: Prisma.JsonWithAggregatesFilter<"BillingEvent">;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"BillingEvent"> | Date | string;
};
export type BillingEventCreateInput = {
    id?: string;
    providerEventId: string;
    eventType: string;
    payload: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
    user: Prisma.UserCreateNestedOneWithoutBillingEventsInput;
};
export type BillingEventUncheckedCreateInput = {
    id?: string;
    userId: string;
    providerEventId: string;
    eventType: string;
    payload: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
};
export type BillingEventUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    providerEventId?: Prisma.StringFieldUpdateOperationsInput | string;
    eventType?: Prisma.StringFieldUpdateOperationsInput | string;
    payload?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    user?: Prisma.UserUpdateOneRequiredWithoutBillingEventsNestedInput;
};
export type BillingEventUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    providerEventId?: Prisma.StringFieldUpdateOperationsInput | string;
    eventType?: Prisma.StringFieldUpdateOperationsInput | string;
    payload?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type BillingEventCreateManyInput = {
    id?: string;
    userId: string;
    providerEventId: string;
    eventType: string;
    payload: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
};
export type BillingEventUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    providerEventId?: Prisma.StringFieldUpdateOperationsInput | string;
    eventType?: Prisma.StringFieldUpdateOperationsInput | string;
    payload?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type BillingEventUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    providerEventId?: Prisma.StringFieldUpdateOperationsInput | string;
    eventType?: Prisma.StringFieldUpdateOperationsInput | string;
    payload?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type BillingEventListRelationFilter = {
    every?: Prisma.BillingEventWhereInput;
    some?: Prisma.BillingEventWhereInput;
    none?: Prisma.BillingEventWhereInput;
};
export type BillingEventOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type BillingEventCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    providerEventId?: Prisma.SortOrder;
    eventType?: Prisma.SortOrder;
    payload?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type BillingEventMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    providerEventId?: Prisma.SortOrder;
    eventType?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type BillingEventMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    providerEventId?: Prisma.SortOrder;
    eventType?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type BillingEventCreateNestedManyWithoutUserInput = {
    create?: Prisma.XOR<Prisma.BillingEventCreateWithoutUserInput, Prisma.BillingEventUncheckedCreateWithoutUserInput> | Prisma.BillingEventCreateWithoutUserInput[] | Prisma.BillingEventUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.BillingEventCreateOrConnectWithoutUserInput | Prisma.BillingEventCreateOrConnectWithoutUserInput[];
    createMany?: Prisma.BillingEventCreateManyUserInputEnvelope;
    connect?: Prisma.BillingEventWhereUniqueInput | Prisma.BillingEventWhereUniqueInput[];
};
export type BillingEventUncheckedCreateNestedManyWithoutUserInput = {
    create?: Prisma.XOR<Prisma.BillingEventCreateWithoutUserInput, Prisma.BillingEventUncheckedCreateWithoutUserInput> | Prisma.BillingEventCreateWithoutUserInput[] | Prisma.BillingEventUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.BillingEventCreateOrConnectWithoutUserInput | Prisma.BillingEventCreateOrConnectWithoutUserInput[];
    createMany?: Prisma.BillingEventCreateManyUserInputEnvelope;
    connect?: Prisma.BillingEventWhereUniqueInput | Prisma.BillingEventWhereUniqueInput[];
};
export type BillingEventUpdateManyWithoutUserNestedInput = {
    create?: Prisma.XOR<Prisma.BillingEventCreateWithoutUserInput, Prisma.BillingEventUncheckedCreateWithoutUserInput> | Prisma.BillingEventCreateWithoutUserInput[] | Prisma.BillingEventUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.BillingEventCreateOrConnectWithoutUserInput | Prisma.BillingEventCreateOrConnectWithoutUserInput[];
    upsert?: Prisma.BillingEventUpsertWithWhereUniqueWithoutUserInput | Prisma.BillingEventUpsertWithWhereUniqueWithoutUserInput[];
    createMany?: Prisma.BillingEventCreateManyUserInputEnvelope;
    set?: Prisma.BillingEventWhereUniqueInput | Prisma.BillingEventWhereUniqueInput[];
    disconnect?: Prisma.BillingEventWhereUniqueInput | Prisma.BillingEventWhereUniqueInput[];
    delete?: Prisma.BillingEventWhereUniqueInput | Prisma.BillingEventWhereUniqueInput[];
    connect?: Prisma.BillingEventWhereUniqueInput | Prisma.BillingEventWhereUniqueInput[];
    update?: Prisma.BillingEventUpdateWithWhereUniqueWithoutUserInput | Prisma.BillingEventUpdateWithWhereUniqueWithoutUserInput[];
    updateMany?: Prisma.BillingEventUpdateManyWithWhereWithoutUserInput | Prisma.BillingEventUpdateManyWithWhereWithoutUserInput[];
    deleteMany?: Prisma.BillingEventScalarWhereInput | Prisma.BillingEventScalarWhereInput[];
};
export type BillingEventUncheckedUpdateManyWithoutUserNestedInput = {
    create?: Prisma.XOR<Prisma.BillingEventCreateWithoutUserInput, Prisma.BillingEventUncheckedCreateWithoutUserInput> | Prisma.BillingEventCreateWithoutUserInput[] | Prisma.BillingEventUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.BillingEventCreateOrConnectWithoutUserInput | Prisma.BillingEventCreateOrConnectWithoutUserInput[];
    upsert?: Prisma.BillingEventUpsertWithWhereUniqueWithoutUserInput | Prisma.BillingEventUpsertWithWhereUniqueWithoutUserInput[];
    createMany?: Prisma.BillingEventCreateManyUserInputEnvelope;
    set?: Prisma.BillingEventWhereUniqueInput | Prisma.BillingEventWhereUniqueInput[];
    disconnect?: Prisma.BillingEventWhereUniqueInput | Prisma.BillingEventWhereUniqueInput[];
    delete?: Prisma.BillingEventWhereUniqueInput | Prisma.BillingEventWhereUniqueInput[];
    connect?: Prisma.BillingEventWhereUniqueInput | Prisma.BillingEventWhereUniqueInput[];
    update?: Prisma.BillingEventUpdateWithWhereUniqueWithoutUserInput | Prisma.BillingEventUpdateWithWhereUniqueWithoutUserInput[];
    updateMany?: Prisma.BillingEventUpdateManyWithWhereWithoutUserInput | Prisma.BillingEventUpdateManyWithWhereWithoutUserInput[];
    deleteMany?: Prisma.BillingEventScalarWhereInput | Prisma.BillingEventScalarWhereInput[];
};
export type BillingEventCreateWithoutUserInput = {
    id?: string;
    providerEventId: string;
    eventType: string;
    payload: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
};
export type BillingEventUncheckedCreateWithoutUserInput = {
    id?: string;
    providerEventId: string;
    eventType: string;
    payload: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
};
export type BillingEventCreateOrConnectWithoutUserInput = {
    where: Prisma.BillingEventWhereUniqueInput;
    create: Prisma.XOR<Prisma.BillingEventCreateWithoutUserInput, Prisma.BillingEventUncheckedCreateWithoutUserInput>;
};
export type BillingEventCreateManyUserInputEnvelope = {
    data: Prisma.BillingEventCreateManyUserInput | Prisma.BillingEventCreateManyUserInput[];
    skipDuplicates?: boolean;
};
export type BillingEventUpsertWithWhereUniqueWithoutUserInput = {
    where: Prisma.BillingEventWhereUniqueInput;
    update: Prisma.XOR<Prisma.BillingEventUpdateWithoutUserInput, Prisma.BillingEventUncheckedUpdateWithoutUserInput>;
    create: Prisma.XOR<Prisma.BillingEventCreateWithoutUserInput, Prisma.BillingEventUncheckedCreateWithoutUserInput>;
};
export type BillingEventUpdateWithWhereUniqueWithoutUserInput = {
    where: Prisma.BillingEventWhereUniqueInput;
    data: Prisma.XOR<Prisma.BillingEventUpdateWithoutUserInput, Prisma.BillingEventUncheckedUpdateWithoutUserInput>;
};
export type BillingEventUpdateManyWithWhereWithoutUserInput = {
    where: Prisma.BillingEventScalarWhereInput;
    data: Prisma.XOR<Prisma.BillingEventUpdateManyMutationInput, Prisma.BillingEventUncheckedUpdateManyWithoutUserInput>;
};
export type BillingEventScalarWhereInput = {
    AND?: Prisma.BillingEventScalarWhereInput | Prisma.BillingEventScalarWhereInput[];
    OR?: Prisma.BillingEventScalarWhereInput[];
    NOT?: Prisma.BillingEventScalarWhereInput | Prisma.BillingEventScalarWhereInput[];
    id?: Prisma.StringFilter<"BillingEvent"> | string;
    userId?: Prisma.StringFilter<"BillingEvent"> | string;
    providerEventId?: Prisma.StringFilter<"BillingEvent"> | string;
    eventType?: Prisma.StringFilter<"BillingEvent"> | string;
    payload?: Prisma.JsonFilter<"BillingEvent">;
    createdAt?: Prisma.DateTimeFilter<"BillingEvent"> | Date | string;
};
export type BillingEventCreateManyUserInput = {
    id?: string;
    providerEventId: string;
    eventType: string;
    payload: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Date | string;
};
export type BillingEventUpdateWithoutUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    providerEventId?: Prisma.StringFieldUpdateOperationsInput | string;
    eventType?: Prisma.StringFieldUpdateOperationsInput | string;
    payload?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type BillingEventUncheckedUpdateWithoutUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    providerEventId?: Prisma.StringFieldUpdateOperationsInput | string;
    eventType?: Prisma.StringFieldUpdateOperationsInput | string;
    payload?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type BillingEventUncheckedUpdateManyWithoutUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    providerEventId?: Prisma.StringFieldUpdateOperationsInput | string;
    eventType?: Prisma.StringFieldUpdateOperationsInput | string;
    payload?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type BillingEventSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    userId?: boolean;
    providerEventId?: boolean;
    eventType?: boolean;
    payload?: boolean;
    createdAt?: boolean;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["billingEvent"]>;
export type BillingEventSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    userId?: boolean;
    providerEventId?: boolean;
    eventType?: boolean;
    payload?: boolean;
    createdAt?: boolean;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["billingEvent"]>;
export type BillingEventSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    userId?: boolean;
    providerEventId?: boolean;
    eventType?: boolean;
    payload?: boolean;
    createdAt?: boolean;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["billingEvent"]>;
export type BillingEventSelectScalar = {
    id?: boolean;
    userId?: boolean;
    providerEventId?: boolean;
    eventType?: boolean;
    payload?: boolean;
    createdAt?: boolean;
};
export type BillingEventOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "userId" | "providerEventId" | "eventType" | "payload" | "createdAt", ExtArgs["result"]["billingEvent"]>;
export type BillingEventInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
};
export type BillingEventIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
};
export type BillingEventIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
};
export type $BillingEventPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "BillingEvent";
    objects: {
        user: Prisma.$UserPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        userId: string;
        providerEventId: string;
        eventType: string;
        payload: runtime.JsonValue;
        createdAt: Date;
    }, ExtArgs["result"]["billingEvent"]>;
    composites: {};
};
export type BillingEventGetPayload<S extends boolean | null | undefined | BillingEventDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$BillingEventPayload, S>;
export type BillingEventCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<BillingEventFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: BillingEventCountAggregateInputType | true;
};
export interface BillingEventDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['BillingEvent'];
        meta: {
            name: 'BillingEvent';
        };
    };
    findUnique<T extends BillingEventFindUniqueArgs>(args: Prisma.SelectSubset<T, BillingEventFindUniqueArgs<ExtArgs>>): Prisma.Prisma__BillingEventClient<runtime.Types.Result.GetResult<Prisma.$BillingEventPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends BillingEventFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, BillingEventFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__BillingEventClient<runtime.Types.Result.GetResult<Prisma.$BillingEventPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends BillingEventFindFirstArgs>(args?: Prisma.SelectSubset<T, BillingEventFindFirstArgs<ExtArgs>>): Prisma.Prisma__BillingEventClient<runtime.Types.Result.GetResult<Prisma.$BillingEventPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends BillingEventFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, BillingEventFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__BillingEventClient<runtime.Types.Result.GetResult<Prisma.$BillingEventPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends BillingEventFindManyArgs>(args?: Prisma.SelectSubset<T, BillingEventFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$BillingEventPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends BillingEventCreateArgs>(args: Prisma.SelectSubset<T, BillingEventCreateArgs<ExtArgs>>): Prisma.Prisma__BillingEventClient<runtime.Types.Result.GetResult<Prisma.$BillingEventPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends BillingEventCreateManyArgs>(args?: Prisma.SelectSubset<T, BillingEventCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends BillingEventCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, BillingEventCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$BillingEventPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends BillingEventDeleteArgs>(args: Prisma.SelectSubset<T, BillingEventDeleteArgs<ExtArgs>>): Prisma.Prisma__BillingEventClient<runtime.Types.Result.GetResult<Prisma.$BillingEventPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends BillingEventUpdateArgs>(args: Prisma.SelectSubset<T, BillingEventUpdateArgs<ExtArgs>>): Prisma.Prisma__BillingEventClient<runtime.Types.Result.GetResult<Prisma.$BillingEventPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends BillingEventDeleteManyArgs>(args?: Prisma.SelectSubset<T, BillingEventDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends BillingEventUpdateManyArgs>(args: Prisma.SelectSubset<T, BillingEventUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends BillingEventUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, BillingEventUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$BillingEventPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends BillingEventUpsertArgs>(args: Prisma.SelectSubset<T, BillingEventUpsertArgs<ExtArgs>>): Prisma.Prisma__BillingEventClient<runtime.Types.Result.GetResult<Prisma.$BillingEventPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends BillingEventCountArgs>(args?: Prisma.Subset<T, BillingEventCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], BillingEventCountAggregateOutputType> : number>;
    aggregate<T extends BillingEventAggregateArgs>(args: Prisma.Subset<T, BillingEventAggregateArgs>): Prisma.PrismaPromise<GetBillingEventAggregateType<T>>;
    groupBy<T extends BillingEventGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: BillingEventGroupByArgs['orderBy'];
    } : {
        orderBy?: BillingEventGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, BillingEventGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetBillingEventGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: BillingEventFieldRefs;
}
export interface Prisma__BillingEventClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    user<T extends Prisma.UserDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.UserDefaultArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface BillingEventFieldRefs {
    readonly id: Prisma.FieldRef<"BillingEvent", 'String'>;
    readonly userId: Prisma.FieldRef<"BillingEvent", 'String'>;
    readonly providerEventId: Prisma.FieldRef<"BillingEvent", 'String'>;
    readonly eventType: Prisma.FieldRef<"BillingEvent", 'String'>;
    readonly payload: Prisma.FieldRef<"BillingEvent", 'Json'>;
    readonly createdAt: Prisma.FieldRef<"BillingEvent", 'DateTime'>;
}
export type BillingEventFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BillingEventSelect<ExtArgs> | null;
    omit?: Prisma.BillingEventOmit<ExtArgs> | null;
    include?: Prisma.BillingEventInclude<ExtArgs> | null;
    where: Prisma.BillingEventWhereUniqueInput;
};
export type BillingEventFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BillingEventSelect<ExtArgs> | null;
    omit?: Prisma.BillingEventOmit<ExtArgs> | null;
    include?: Prisma.BillingEventInclude<ExtArgs> | null;
    where: Prisma.BillingEventWhereUniqueInput;
};
export type BillingEventFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type BillingEventFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type BillingEventFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type BillingEventCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BillingEventSelect<ExtArgs> | null;
    omit?: Prisma.BillingEventOmit<ExtArgs> | null;
    include?: Prisma.BillingEventInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.BillingEventCreateInput, Prisma.BillingEventUncheckedCreateInput>;
};
export type BillingEventCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.BillingEventCreateManyInput | Prisma.BillingEventCreateManyInput[];
    skipDuplicates?: boolean;
};
export type BillingEventCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BillingEventSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.BillingEventOmit<ExtArgs> | null;
    data: Prisma.BillingEventCreateManyInput | Prisma.BillingEventCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.BillingEventIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type BillingEventUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BillingEventSelect<ExtArgs> | null;
    omit?: Prisma.BillingEventOmit<ExtArgs> | null;
    include?: Prisma.BillingEventInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.BillingEventUpdateInput, Prisma.BillingEventUncheckedUpdateInput>;
    where: Prisma.BillingEventWhereUniqueInput;
};
export type BillingEventUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.BillingEventUpdateManyMutationInput, Prisma.BillingEventUncheckedUpdateManyInput>;
    where?: Prisma.BillingEventWhereInput;
    limit?: number;
};
export type BillingEventUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BillingEventSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.BillingEventOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.BillingEventUpdateManyMutationInput, Prisma.BillingEventUncheckedUpdateManyInput>;
    where?: Prisma.BillingEventWhereInput;
    limit?: number;
    include?: Prisma.BillingEventIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type BillingEventUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BillingEventSelect<ExtArgs> | null;
    omit?: Prisma.BillingEventOmit<ExtArgs> | null;
    include?: Prisma.BillingEventInclude<ExtArgs> | null;
    where: Prisma.BillingEventWhereUniqueInput;
    create: Prisma.XOR<Prisma.BillingEventCreateInput, Prisma.BillingEventUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.BillingEventUpdateInput, Prisma.BillingEventUncheckedUpdateInput>;
};
export type BillingEventDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BillingEventSelect<ExtArgs> | null;
    omit?: Prisma.BillingEventOmit<ExtArgs> | null;
    include?: Prisma.BillingEventInclude<ExtArgs> | null;
    where: Prisma.BillingEventWhereUniqueInput;
};
export type BillingEventDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.BillingEventWhereInput;
    limit?: number;
};
export type BillingEventDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BillingEventSelect<ExtArgs> | null;
    omit?: Prisma.BillingEventOmit<ExtArgs> | null;
    include?: Prisma.BillingEventInclude<ExtArgs> | null;
};
