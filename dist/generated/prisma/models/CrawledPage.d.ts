import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type CrawledPageModel = runtime.Types.Result.DefaultSelection<Prisma.$CrawledPagePayload>;
export type AggregateCrawledPage = {
    _count: CrawledPageCountAggregateOutputType | null;
    _avg: CrawledPageAvgAggregateOutputType | null;
    _sum: CrawledPageSumAggregateOutputType | null;
    _min: CrawledPageMinAggregateOutputType | null;
    _max: CrawledPageMaxAggregateOutputType | null;
};
export type CrawledPageAvgAggregateOutputType = {
    statusCode: number | null;
    h1Count: number | null;
    h2Count: number | null;
    internalLinkCount: number | null;
    responseTimeMs: number | null;
    htmlBytes: number | null;
};
export type CrawledPageSumAggregateOutputType = {
    statusCode: number | null;
    h1Count: number | null;
    h2Count: number | null;
    internalLinkCount: number | null;
    responseTimeMs: number | null;
    htmlBytes: number | null;
};
export type CrawledPageMinAggregateOutputType = {
    id: string | null;
    auditId: string | null;
    url: string | null;
    statusCode: number | null;
    title: string | null;
    description: string | null;
    canonical: string | null;
    h1Count: number | null;
    h2Count: number | null;
    internalLinkCount: number | null;
    responseTimeMs: number | null;
    htmlBytes: number | null;
    hasStructuredData: boolean | null;
    createdAt: Date | null;
};
export type CrawledPageMaxAggregateOutputType = {
    id: string | null;
    auditId: string | null;
    url: string | null;
    statusCode: number | null;
    title: string | null;
    description: string | null;
    canonical: string | null;
    h1Count: number | null;
    h2Count: number | null;
    internalLinkCount: number | null;
    responseTimeMs: number | null;
    htmlBytes: number | null;
    hasStructuredData: boolean | null;
    createdAt: Date | null;
};
export type CrawledPageCountAggregateOutputType = {
    id: number;
    auditId: number;
    url: number;
    statusCode: number;
    title: number;
    description: number;
    canonical: number;
    h1Count: number;
    h2Count: number;
    internalLinkCount: number;
    responseTimeMs: number;
    htmlBytes: number;
    hasStructuredData: number;
    createdAt: number;
    _all: number;
};
export type CrawledPageAvgAggregateInputType = {
    statusCode?: true;
    h1Count?: true;
    h2Count?: true;
    internalLinkCount?: true;
    responseTimeMs?: true;
    htmlBytes?: true;
};
export type CrawledPageSumAggregateInputType = {
    statusCode?: true;
    h1Count?: true;
    h2Count?: true;
    internalLinkCount?: true;
    responseTimeMs?: true;
    htmlBytes?: true;
};
export type CrawledPageMinAggregateInputType = {
    id?: true;
    auditId?: true;
    url?: true;
    statusCode?: true;
    title?: true;
    description?: true;
    canonical?: true;
    h1Count?: true;
    h2Count?: true;
    internalLinkCount?: true;
    responseTimeMs?: true;
    htmlBytes?: true;
    hasStructuredData?: true;
    createdAt?: true;
};
export type CrawledPageMaxAggregateInputType = {
    id?: true;
    auditId?: true;
    url?: true;
    statusCode?: true;
    title?: true;
    description?: true;
    canonical?: true;
    h1Count?: true;
    h2Count?: true;
    internalLinkCount?: true;
    responseTimeMs?: true;
    htmlBytes?: true;
    hasStructuredData?: true;
    createdAt?: true;
};
export type CrawledPageCountAggregateInputType = {
    id?: true;
    auditId?: true;
    url?: true;
    statusCode?: true;
    title?: true;
    description?: true;
    canonical?: true;
    h1Count?: true;
    h2Count?: true;
    internalLinkCount?: true;
    responseTimeMs?: true;
    htmlBytes?: true;
    hasStructuredData?: true;
    createdAt?: true;
    _all?: true;
};
export type CrawledPageAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.CrawledPageWhereInput;
    orderBy?: Prisma.CrawledPageOrderByWithRelationInput | Prisma.CrawledPageOrderByWithRelationInput[];
    cursor?: Prisma.CrawledPageWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | CrawledPageCountAggregateInputType;
    _avg?: CrawledPageAvgAggregateInputType;
    _sum?: CrawledPageSumAggregateInputType;
    _min?: CrawledPageMinAggregateInputType;
    _max?: CrawledPageMaxAggregateInputType;
};
export type GetCrawledPageAggregateType<T extends CrawledPageAggregateArgs> = {
    [P in keyof T & keyof AggregateCrawledPage]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateCrawledPage[P]> : Prisma.GetScalarType<T[P], AggregateCrawledPage[P]>;
};
export type CrawledPageGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.CrawledPageWhereInput;
    orderBy?: Prisma.CrawledPageOrderByWithAggregationInput | Prisma.CrawledPageOrderByWithAggregationInput[];
    by: Prisma.CrawledPageScalarFieldEnum[] | Prisma.CrawledPageScalarFieldEnum;
    having?: Prisma.CrawledPageScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: CrawledPageCountAggregateInputType | true;
    _avg?: CrawledPageAvgAggregateInputType;
    _sum?: CrawledPageSumAggregateInputType;
    _min?: CrawledPageMinAggregateInputType;
    _max?: CrawledPageMaxAggregateInputType;
};
export type CrawledPageGroupByOutputType = {
    id: string;
    auditId: string;
    url: string;
    statusCode: number | null;
    title: string | null;
    description: string | null;
    canonical: string | null;
    h1Count: number;
    h2Count: number;
    internalLinkCount: number;
    responseTimeMs: number | null;
    htmlBytes: number | null;
    hasStructuredData: boolean;
    createdAt: Date;
    _count: CrawledPageCountAggregateOutputType | null;
    _avg: CrawledPageAvgAggregateOutputType | null;
    _sum: CrawledPageSumAggregateOutputType | null;
    _min: CrawledPageMinAggregateOutputType | null;
    _max: CrawledPageMaxAggregateOutputType | null;
};
export type GetCrawledPageGroupByPayload<T extends CrawledPageGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<CrawledPageGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof CrawledPageGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], CrawledPageGroupByOutputType[P]> : Prisma.GetScalarType<T[P], CrawledPageGroupByOutputType[P]>;
}>>;
export type CrawledPageWhereInput = {
    AND?: Prisma.CrawledPageWhereInput | Prisma.CrawledPageWhereInput[];
    OR?: Prisma.CrawledPageWhereInput[];
    NOT?: Prisma.CrawledPageWhereInput | Prisma.CrawledPageWhereInput[];
    id?: Prisma.StringFilter<"CrawledPage"> | string;
    auditId?: Prisma.StringFilter<"CrawledPage"> | string;
    url?: Prisma.StringFilter<"CrawledPage"> | string;
    statusCode?: Prisma.IntNullableFilter<"CrawledPage"> | number | null;
    title?: Prisma.StringNullableFilter<"CrawledPage"> | string | null;
    description?: Prisma.StringNullableFilter<"CrawledPage"> | string | null;
    canonical?: Prisma.StringNullableFilter<"CrawledPage"> | string | null;
    h1Count?: Prisma.IntFilter<"CrawledPage"> | number;
    h2Count?: Prisma.IntFilter<"CrawledPage"> | number;
    internalLinkCount?: Prisma.IntFilter<"CrawledPage"> | number;
    responseTimeMs?: Prisma.IntNullableFilter<"CrawledPage"> | number | null;
    htmlBytes?: Prisma.IntNullableFilter<"CrawledPage"> | number | null;
    hasStructuredData?: Prisma.BoolFilter<"CrawledPage"> | boolean;
    createdAt?: Prisma.DateTimeFilter<"CrawledPage"> | Date | string;
    audit?: Prisma.XOR<Prisma.AuditScalarRelationFilter, Prisma.AuditWhereInput>;
    issues?: Prisma.AuditIssueListRelationFilter;
};
export type CrawledPageOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    auditId?: Prisma.SortOrder;
    url?: Prisma.SortOrder;
    statusCode?: Prisma.SortOrderInput | Prisma.SortOrder;
    title?: Prisma.SortOrderInput | Prisma.SortOrder;
    description?: Prisma.SortOrderInput | Prisma.SortOrder;
    canonical?: Prisma.SortOrderInput | Prisma.SortOrder;
    h1Count?: Prisma.SortOrder;
    h2Count?: Prisma.SortOrder;
    internalLinkCount?: Prisma.SortOrder;
    responseTimeMs?: Prisma.SortOrderInput | Prisma.SortOrder;
    htmlBytes?: Prisma.SortOrderInput | Prisma.SortOrder;
    hasStructuredData?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    audit?: Prisma.AuditOrderByWithRelationInput;
    issues?: Prisma.AuditIssueOrderByRelationAggregateInput;
};
export type CrawledPageWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    auditId_url?: Prisma.CrawledPageAuditIdUrlCompoundUniqueInput;
    AND?: Prisma.CrawledPageWhereInput | Prisma.CrawledPageWhereInput[];
    OR?: Prisma.CrawledPageWhereInput[];
    NOT?: Prisma.CrawledPageWhereInput | Prisma.CrawledPageWhereInput[];
    auditId?: Prisma.StringFilter<"CrawledPage"> | string;
    url?: Prisma.StringFilter<"CrawledPage"> | string;
    statusCode?: Prisma.IntNullableFilter<"CrawledPage"> | number | null;
    title?: Prisma.StringNullableFilter<"CrawledPage"> | string | null;
    description?: Prisma.StringNullableFilter<"CrawledPage"> | string | null;
    canonical?: Prisma.StringNullableFilter<"CrawledPage"> | string | null;
    h1Count?: Prisma.IntFilter<"CrawledPage"> | number;
    h2Count?: Prisma.IntFilter<"CrawledPage"> | number;
    internalLinkCount?: Prisma.IntFilter<"CrawledPage"> | number;
    responseTimeMs?: Prisma.IntNullableFilter<"CrawledPage"> | number | null;
    htmlBytes?: Prisma.IntNullableFilter<"CrawledPage"> | number | null;
    hasStructuredData?: Prisma.BoolFilter<"CrawledPage"> | boolean;
    createdAt?: Prisma.DateTimeFilter<"CrawledPage"> | Date | string;
    audit?: Prisma.XOR<Prisma.AuditScalarRelationFilter, Prisma.AuditWhereInput>;
    issues?: Prisma.AuditIssueListRelationFilter;
}, "id" | "auditId_url">;
export type CrawledPageOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    auditId?: Prisma.SortOrder;
    url?: Prisma.SortOrder;
    statusCode?: Prisma.SortOrderInput | Prisma.SortOrder;
    title?: Prisma.SortOrderInput | Prisma.SortOrder;
    description?: Prisma.SortOrderInput | Prisma.SortOrder;
    canonical?: Prisma.SortOrderInput | Prisma.SortOrder;
    h1Count?: Prisma.SortOrder;
    h2Count?: Prisma.SortOrder;
    internalLinkCount?: Prisma.SortOrder;
    responseTimeMs?: Prisma.SortOrderInput | Prisma.SortOrder;
    htmlBytes?: Prisma.SortOrderInput | Prisma.SortOrder;
    hasStructuredData?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    _count?: Prisma.CrawledPageCountOrderByAggregateInput;
    _avg?: Prisma.CrawledPageAvgOrderByAggregateInput;
    _max?: Prisma.CrawledPageMaxOrderByAggregateInput;
    _min?: Prisma.CrawledPageMinOrderByAggregateInput;
    _sum?: Prisma.CrawledPageSumOrderByAggregateInput;
};
export type CrawledPageScalarWhereWithAggregatesInput = {
    AND?: Prisma.CrawledPageScalarWhereWithAggregatesInput | Prisma.CrawledPageScalarWhereWithAggregatesInput[];
    OR?: Prisma.CrawledPageScalarWhereWithAggregatesInput[];
    NOT?: Prisma.CrawledPageScalarWhereWithAggregatesInput | Prisma.CrawledPageScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"CrawledPage"> | string;
    auditId?: Prisma.StringWithAggregatesFilter<"CrawledPage"> | string;
    url?: Prisma.StringWithAggregatesFilter<"CrawledPage"> | string;
    statusCode?: Prisma.IntNullableWithAggregatesFilter<"CrawledPage"> | number | null;
    title?: Prisma.StringNullableWithAggregatesFilter<"CrawledPage"> | string | null;
    description?: Prisma.StringNullableWithAggregatesFilter<"CrawledPage"> | string | null;
    canonical?: Prisma.StringNullableWithAggregatesFilter<"CrawledPage"> | string | null;
    h1Count?: Prisma.IntWithAggregatesFilter<"CrawledPage"> | number;
    h2Count?: Prisma.IntWithAggregatesFilter<"CrawledPage"> | number;
    internalLinkCount?: Prisma.IntWithAggregatesFilter<"CrawledPage"> | number;
    responseTimeMs?: Prisma.IntNullableWithAggregatesFilter<"CrawledPage"> | number | null;
    htmlBytes?: Prisma.IntNullableWithAggregatesFilter<"CrawledPage"> | number | null;
    hasStructuredData?: Prisma.BoolWithAggregatesFilter<"CrawledPage"> | boolean;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"CrawledPage"> | Date | string;
};
export type CrawledPageCreateInput = {
    id?: string;
    url: string;
    statusCode?: number | null;
    title?: string | null;
    description?: string | null;
    canonical?: string | null;
    h1Count?: number;
    h2Count?: number;
    internalLinkCount?: number;
    responseTimeMs?: number | null;
    htmlBytes?: number | null;
    hasStructuredData?: boolean;
    createdAt?: Date | string;
    audit: Prisma.AuditCreateNestedOneWithoutPagesInput;
    issues?: Prisma.AuditIssueCreateNestedManyWithoutPageInput;
};
export type CrawledPageUncheckedCreateInput = {
    id?: string;
    auditId: string;
    url: string;
    statusCode?: number | null;
    title?: string | null;
    description?: string | null;
    canonical?: string | null;
    h1Count?: number;
    h2Count?: number;
    internalLinkCount?: number;
    responseTimeMs?: number | null;
    htmlBytes?: number | null;
    hasStructuredData?: boolean;
    createdAt?: Date | string;
    issues?: Prisma.AuditIssueUncheckedCreateNestedManyWithoutPageInput;
};
export type CrawledPageUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    url?: Prisma.StringFieldUpdateOperationsInput | string;
    statusCode?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    title?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    canonical?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    h1Count?: Prisma.IntFieldUpdateOperationsInput | number;
    h2Count?: Prisma.IntFieldUpdateOperationsInput | number;
    internalLinkCount?: Prisma.IntFieldUpdateOperationsInput | number;
    responseTimeMs?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    htmlBytes?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    hasStructuredData?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    audit?: Prisma.AuditUpdateOneRequiredWithoutPagesNestedInput;
    issues?: Prisma.AuditIssueUpdateManyWithoutPageNestedInput;
};
export type CrawledPageUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    auditId?: Prisma.StringFieldUpdateOperationsInput | string;
    url?: Prisma.StringFieldUpdateOperationsInput | string;
    statusCode?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    title?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    canonical?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    h1Count?: Prisma.IntFieldUpdateOperationsInput | number;
    h2Count?: Prisma.IntFieldUpdateOperationsInput | number;
    internalLinkCount?: Prisma.IntFieldUpdateOperationsInput | number;
    responseTimeMs?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    htmlBytes?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    hasStructuredData?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    issues?: Prisma.AuditIssueUncheckedUpdateManyWithoutPageNestedInput;
};
export type CrawledPageCreateManyInput = {
    id?: string;
    auditId: string;
    url: string;
    statusCode?: number | null;
    title?: string | null;
    description?: string | null;
    canonical?: string | null;
    h1Count?: number;
    h2Count?: number;
    internalLinkCount?: number;
    responseTimeMs?: number | null;
    htmlBytes?: number | null;
    hasStructuredData?: boolean;
    createdAt?: Date | string;
};
export type CrawledPageUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    url?: Prisma.StringFieldUpdateOperationsInput | string;
    statusCode?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    title?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    canonical?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    h1Count?: Prisma.IntFieldUpdateOperationsInput | number;
    h2Count?: Prisma.IntFieldUpdateOperationsInput | number;
    internalLinkCount?: Prisma.IntFieldUpdateOperationsInput | number;
    responseTimeMs?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    htmlBytes?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    hasStructuredData?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type CrawledPageUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    auditId?: Prisma.StringFieldUpdateOperationsInput | string;
    url?: Prisma.StringFieldUpdateOperationsInput | string;
    statusCode?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    title?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    canonical?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    h1Count?: Prisma.IntFieldUpdateOperationsInput | number;
    h2Count?: Prisma.IntFieldUpdateOperationsInput | number;
    internalLinkCount?: Prisma.IntFieldUpdateOperationsInput | number;
    responseTimeMs?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    htmlBytes?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    hasStructuredData?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type CrawledPageListRelationFilter = {
    every?: Prisma.CrawledPageWhereInput;
    some?: Prisma.CrawledPageWhereInput;
    none?: Prisma.CrawledPageWhereInput;
};
export type CrawledPageOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type CrawledPageAuditIdUrlCompoundUniqueInput = {
    auditId: string;
    url: string;
};
export type CrawledPageCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    auditId?: Prisma.SortOrder;
    url?: Prisma.SortOrder;
    statusCode?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    canonical?: Prisma.SortOrder;
    h1Count?: Prisma.SortOrder;
    h2Count?: Prisma.SortOrder;
    internalLinkCount?: Prisma.SortOrder;
    responseTimeMs?: Prisma.SortOrder;
    htmlBytes?: Prisma.SortOrder;
    hasStructuredData?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type CrawledPageAvgOrderByAggregateInput = {
    statusCode?: Prisma.SortOrder;
    h1Count?: Prisma.SortOrder;
    h2Count?: Prisma.SortOrder;
    internalLinkCount?: Prisma.SortOrder;
    responseTimeMs?: Prisma.SortOrder;
    htmlBytes?: Prisma.SortOrder;
};
export type CrawledPageMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    auditId?: Prisma.SortOrder;
    url?: Prisma.SortOrder;
    statusCode?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    canonical?: Prisma.SortOrder;
    h1Count?: Prisma.SortOrder;
    h2Count?: Prisma.SortOrder;
    internalLinkCount?: Prisma.SortOrder;
    responseTimeMs?: Prisma.SortOrder;
    htmlBytes?: Prisma.SortOrder;
    hasStructuredData?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type CrawledPageMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    auditId?: Prisma.SortOrder;
    url?: Prisma.SortOrder;
    statusCode?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    canonical?: Prisma.SortOrder;
    h1Count?: Prisma.SortOrder;
    h2Count?: Prisma.SortOrder;
    internalLinkCount?: Prisma.SortOrder;
    responseTimeMs?: Prisma.SortOrder;
    htmlBytes?: Prisma.SortOrder;
    hasStructuredData?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type CrawledPageSumOrderByAggregateInput = {
    statusCode?: Prisma.SortOrder;
    h1Count?: Prisma.SortOrder;
    h2Count?: Prisma.SortOrder;
    internalLinkCount?: Prisma.SortOrder;
    responseTimeMs?: Prisma.SortOrder;
    htmlBytes?: Prisma.SortOrder;
};
export type CrawledPageNullableScalarRelationFilter = {
    is?: Prisma.CrawledPageWhereInput | null;
    isNot?: Prisma.CrawledPageWhereInput | null;
};
export type CrawledPageCreateNestedManyWithoutAuditInput = {
    create?: Prisma.XOR<Prisma.CrawledPageCreateWithoutAuditInput, Prisma.CrawledPageUncheckedCreateWithoutAuditInput> | Prisma.CrawledPageCreateWithoutAuditInput[] | Prisma.CrawledPageUncheckedCreateWithoutAuditInput[];
    connectOrCreate?: Prisma.CrawledPageCreateOrConnectWithoutAuditInput | Prisma.CrawledPageCreateOrConnectWithoutAuditInput[];
    createMany?: Prisma.CrawledPageCreateManyAuditInputEnvelope;
    connect?: Prisma.CrawledPageWhereUniqueInput | Prisma.CrawledPageWhereUniqueInput[];
};
export type CrawledPageUncheckedCreateNestedManyWithoutAuditInput = {
    create?: Prisma.XOR<Prisma.CrawledPageCreateWithoutAuditInput, Prisma.CrawledPageUncheckedCreateWithoutAuditInput> | Prisma.CrawledPageCreateWithoutAuditInput[] | Prisma.CrawledPageUncheckedCreateWithoutAuditInput[];
    connectOrCreate?: Prisma.CrawledPageCreateOrConnectWithoutAuditInput | Prisma.CrawledPageCreateOrConnectWithoutAuditInput[];
    createMany?: Prisma.CrawledPageCreateManyAuditInputEnvelope;
    connect?: Prisma.CrawledPageWhereUniqueInput | Prisma.CrawledPageWhereUniqueInput[];
};
export type CrawledPageUpdateManyWithoutAuditNestedInput = {
    create?: Prisma.XOR<Prisma.CrawledPageCreateWithoutAuditInput, Prisma.CrawledPageUncheckedCreateWithoutAuditInput> | Prisma.CrawledPageCreateWithoutAuditInput[] | Prisma.CrawledPageUncheckedCreateWithoutAuditInput[];
    connectOrCreate?: Prisma.CrawledPageCreateOrConnectWithoutAuditInput | Prisma.CrawledPageCreateOrConnectWithoutAuditInput[];
    upsert?: Prisma.CrawledPageUpsertWithWhereUniqueWithoutAuditInput | Prisma.CrawledPageUpsertWithWhereUniqueWithoutAuditInput[];
    createMany?: Prisma.CrawledPageCreateManyAuditInputEnvelope;
    set?: Prisma.CrawledPageWhereUniqueInput | Prisma.CrawledPageWhereUniqueInput[];
    disconnect?: Prisma.CrawledPageWhereUniqueInput | Prisma.CrawledPageWhereUniqueInput[];
    delete?: Prisma.CrawledPageWhereUniqueInput | Prisma.CrawledPageWhereUniqueInput[];
    connect?: Prisma.CrawledPageWhereUniqueInput | Prisma.CrawledPageWhereUniqueInput[];
    update?: Prisma.CrawledPageUpdateWithWhereUniqueWithoutAuditInput | Prisma.CrawledPageUpdateWithWhereUniqueWithoutAuditInput[];
    updateMany?: Prisma.CrawledPageUpdateManyWithWhereWithoutAuditInput | Prisma.CrawledPageUpdateManyWithWhereWithoutAuditInput[];
    deleteMany?: Prisma.CrawledPageScalarWhereInput | Prisma.CrawledPageScalarWhereInput[];
};
export type CrawledPageUncheckedUpdateManyWithoutAuditNestedInput = {
    create?: Prisma.XOR<Prisma.CrawledPageCreateWithoutAuditInput, Prisma.CrawledPageUncheckedCreateWithoutAuditInput> | Prisma.CrawledPageCreateWithoutAuditInput[] | Prisma.CrawledPageUncheckedCreateWithoutAuditInput[];
    connectOrCreate?: Prisma.CrawledPageCreateOrConnectWithoutAuditInput | Prisma.CrawledPageCreateOrConnectWithoutAuditInput[];
    upsert?: Prisma.CrawledPageUpsertWithWhereUniqueWithoutAuditInput | Prisma.CrawledPageUpsertWithWhereUniqueWithoutAuditInput[];
    createMany?: Prisma.CrawledPageCreateManyAuditInputEnvelope;
    set?: Prisma.CrawledPageWhereUniqueInput | Prisma.CrawledPageWhereUniqueInput[];
    disconnect?: Prisma.CrawledPageWhereUniqueInput | Prisma.CrawledPageWhereUniqueInput[];
    delete?: Prisma.CrawledPageWhereUniqueInput | Prisma.CrawledPageWhereUniqueInput[];
    connect?: Prisma.CrawledPageWhereUniqueInput | Prisma.CrawledPageWhereUniqueInput[];
    update?: Prisma.CrawledPageUpdateWithWhereUniqueWithoutAuditInput | Prisma.CrawledPageUpdateWithWhereUniqueWithoutAuditInput[];
    updateMany?: Prisma.CrawledPageUpdateManyWithWhereWithoutAuditInput | Prisma.CrawledPageUpdateManyWithWhereWithoutAuditInput[];
    deleteMany?: Prisma.CrawledPageScalarWhereInput | Prisma.CrawledPageScalarWhereInput[];
};
export type CrawledPageCreateNestedOneWithoutIssuesInput = {
    create?: Prisma.XOR<Prisma.CrawledPageCreateWithoutIssuesInput, Prisma.CrawledPageUncheckedCreateWithoutIssuesInput>;
    connectOrCreate?: Prisma.CrawledPageCreateOrConnectWithoutIssuesInput;
    connect?: Prisma.CrawledPageWhereUniqueInput;
};
export type CrawledPageUpdateOneWithoutIssuesNestedInput = {
    create?: Prisma.XOR<Prisma.CrawledPageCreateWithoutIssuesInput, Prisma.CrawledPageUncheckedCreateWithoutIssuesInput>;
    connectOrCreate?: Prisma.CrawledPageCreateOrConnectWithoutIssuesInput;
    upsert?: Prisma.CrawledPageUpsertWithoutIssuesInput;
    disconnect?: Prisma.CrawledPageWhereInput | boolean;
    delete?: Prisma.CrawledPageWhereInput | boolean;
    connect?: Prisma.CrawledPageWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.CrawledPageUpdateToOneWithWhereWithoutIssuesInput, Prisma.CrawledPageUpdateWithoutIssuesInput>, Prisma.CrawledPageUncheckedUpdateWithoutIssuesInput>;
};
export type CrawledPageCreateWithoutAuditInput = {
    id?: string;
    url: string;
    statusCode?: number | null;
    title?: string | null;
    description?: string | null;
    canonical?: string | null;
    h1Count?: number;
    h2Count?: number;
    internalLinkCount?: number;
    responseTimeMs?: number | null;
    htmlBytes?: number | null;
    hasStructuredData?: boolean;
    createdAt?: Date | string;
    issues?: Prisma.AuditIssueCreateNestedManyWithoutPageInput;
};
export type CrawledPageUncheckedCreateWithoutAuditInput = {
    id?: string;
    url: string;
    statusCode?: number | null;
    title?: string | null;
    description?: string | null;
    canonical?: string | null;
    h1Count?: number;
    h2Count?: number;
    internalLinkCount?: number;
    responseTimeMs?: number | null;
    htmlBytes?: number | null;
    hasStructuredData?: boolean;
    createdAt?: Date | string;
    issues?: Prisma.AuditIssueUncheckedCreateNestedManyWithoutPageInput;
};
export type CrawledPageCreateOrConnectWithoutAuditInput = {
    where: Prisma.CrawledPageWhereUniqueInput;
    create: Prisma.XOR<Prisma.CrawledPageCreateWithoutAuditInput, Prisma.CrawledPageUncheckedCreateWithoutAuditInput>;
};
export type CrawledPageCreateManyAuditInputEnvelope = {
    data: Prisma.CrawledPageCreateManyAuditInput | Prisma.CrawledPageCreateManyAuditInput[];
    skipDuplicates?: boolean;
};
export type CrawledPageUpsertWithWhereUniqueWithoutAuditInput = {
    where: Prisma.CrawledPageWhereUniqueInput;
    update: Prisma.XOR<Prisma.CrawledPageUpdateWithoutAuditInput, Prisma.CrawledPageUncheckedUpdateWithoutAuditInput>;
    create: Prisma.XOR<Prisma.CrawledPageCreateWithoutAuditInput, Prisma.CrawledPageUncheckedCreateWithoutAuditInput>;
};
export type CrawledPageUpdateWithWhereUniqueWithoutAuditInput = {
    where: Prisma.CrawledPageWhereUniqueInput;
    data: Prisma.XOR<Prisma.CrawledPageUpdateWithoutAuditInput, Prisma.CrawledPageUncheckedUpdateWithoutAuditInput>;
};
export type CrawledPageUpdateManyWithWhereWithoutAuditInput = {
    where: Prisma.CrawledPageScalarWhereInput;
    data: Prisma.XOR<Prisma.CrawledPageUpdateManyMutationInput, Prisma.CrawledPageUncheckedUpdateManyWithoutAuditInput>;
};
export type CrawledPageScalarWhereInput = {
    AND?: Prisma.CrawledPageScalarWhereInput | Prisma.CrawledPageScalarWhereInput[];
    OR?: Prisma.CrawledPageScalarWhereInput[];
    NOT?: Prisma.CrawledPageScalarWhereInput | Prisma.CrawledPageScalarWhereInput[];
    id?: Prisma.StringFilter<"CrawledPage"> | string;
    auditId?: Prisma.StringFilter<"CrawledPage"> | string;
    url?: Prisma.StringFilter<"CrawledPage"> | string;
    statusCode?: Prisma.IntNullableFilter<"CrawledPage"> | number | null;
    title?: Prisma.StringNullableFilter<"CrawledPage"> | string | null;
    description?: Prisma.StringNullableFilter<"CrawledPage"> | string | null;
    canonical?: Prisma.StringNullableFilter<"CrawledPage"> | string | null;
    h1Count?: Prisma.IntFilter<"CrawledPage"> | number;
    h2Count?: Prisma.IntFilter<"CrawledPage"> | number;
    internalLinkCount?: Prisma.IntFilter<"CrawledPage"> | number;
    responseTimeMs?: Prisma.IntNullableFilter<"CrawledPage"> | number | null;
    htmlBytes?: Prisma.IntNullableFilter<"CrawledPage"> | number | null;
    hasStructuredData?: Prisma.BoolFilter<"CrawledPage"> | boolean;
    createdAt?: Prisma.DateTimeFilter<"CrawledPage"> | Date | string;
};
export type CrawledPageCreateWithoutIssuesInput = {
    id?: string;
    url: string;
    statusCode?: number | null;
    title?: string | null;
    description?: string | null;
    canonical?: string | null;
    h1Count?: number;
    h2Count?: number;
    internalLinkCount?: number;
    responseTimeMs?: number | null;
    htmlBytes?: number | null;
    hasStructuredData?: boolean;
    createdAt?: Date | string;
    audit: Prisma.AuditCreateNestedOneWithoutPagesInput;
};
export type CrawledPageUncheckedCreateWithoutIssuesInput = {
    id?: string;
    auditId: string;
    url: string;
    statusCode?: number | null;
    title?: string | null;
    description?: string | null;
    canonical?: string | null;
    h1Count?: number;
    h2Count?: number;
    internalLinkCount?: number;
    responseTimeMs?: number | null;
    htmlBytes?: number | null;
    hasStructuredData?: boolean;
    createdAt?: Date | string;
};
export type CrawledPageCreateOrConnectWithoutIssuesInput = {
    where: Prisma.CrawledPageWhereUniqueInput;
    create: Prisma.XOR<Prisma.CrawledPageCreateWithoutIssuesInput, Prisma.CrawledPageUncheckedCreateWithoutIssuesInput>;
};
export type CrawledPageUpsertWithoutIssuesInput = {
    update: Prisma.XOR<Prisma.CrawledPageUpdateWithoutIssuesInput, Prisma.CrawledPageUncheckedUpdateWithoutIssuesInput>;
    create: Prisma.XOR<Prisma.CrawledPageCreateWithoutIssuesInput, Prisma.CrawledPageUncheckedCreateWithoutIssuesInput>;
    where?: Prisma.CrawledPageWhereInput;
};
export type CrawledPageUpdateToOneWithWhereWithoutIssuesInput = {
    where?: Prisma.CrawledPageWhereInput;
    data: Prisma.XOR<Prisma.CrawledPageUpdateWithoutIssuesInput, Prisma.CrawledPageUncheckedUpdateWithoutIssuesInput>;
};
export type CrawledPageUpdateWithoutIssuesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    url?: Prisma.StringFieldUpdateOperationsInput | string;
    statusCode?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    title?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    canonical?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    h1Count?: Prisma.IntFieldUpdateOperationsInput | number;
    h2Count?: Prisma.IntFieldUpdateOperationsInput | number;
    internalLinkCount?: Prisma.IntFieldUpdateOperationsInput | number;
    responseTimeMs?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    htmlBytes?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    hasStructuredData?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    audit?: Prisma.AuditUpdateOneRequiredWithoutPagesNestedInput;
};
export type CrawledPageUncheckedUpdateWithoutIssuesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    auditId?: Prisma.StringFieldUpdateOperationsInput | string;
    url?: Prisma.StringFieldUpdateOperationsInput | string;
    statusCode?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    title?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    canonical?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    h1Count?: Prisma.IntFieldUpdateOperationsInput | number;
    h2Count?: Prisma.IntFieldUpdateOperationsInput | number;
    internalLinkCount?: Prisma.IntFieldUpdateOperationsInput | number;
    responseTimeMs?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    htmlBytes?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    hasStructuredData?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type CrawledPageCreateManyAuditInput = {
    id?: string;
    url: string;
    statusCode?: number | null;
    title?: string | null;
    description?: string | null;
    canonical?: string | null;
    h1Count?: number;
    h2Count?: number;
    internalLinkCount?: number;
    responseTimeMs?: number | null;
    htmlBytes?: number | null;
    hasStructuredData?: boolean;
    createdAt?: Date | string;
};
export type CrawledPageUpdateWithoutAuditInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    url?: Prisma.StringFieldUpdateOperationsInput | string;
    statusCode?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    title?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    canonical?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    h1Count?: Prisma.IntFieldUpdateOperationsInput | number;
    h2Count?: Prisma.IntFieldUpdateOperationsInput | number;
    internalLinkCount?: Prisma.IntFieldUpdateOperationsInput | number;
    responseTimeMs?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    htmlBytes?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    hasStructuredData?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    issues?: Prisma.AuditIssueUpdateManyWithoutPageNestedInput;
};
export type CrawledPageUncheckedUpdateWithoutAuditInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    url?: Prisma.StringFieldUpdateOperationsInput | string;
    statusCode?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    title?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    canonical?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    h1Count?: Prisma.IntFieldUpdateOperationsInput | number;
    h2Count?: Prisma.IntFieldUpdateOperationsInput | number;
    internalLinkCount?: Prisma.IntFieldUpdateOperationsInput | number;
    responseTimeMs?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    htmlBytes?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    hasStructuredData?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    issues?: Prisma.AuditIssueUncheckedUpdateManyWithoutPageNestedInput;
};
export type CrawledPageUncheckedUpdateManyWithoutAuditInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    url?: Prisma.StringFieldUpdateOperationsInput | string;
    statusCode?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    title?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    canonical?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    h1Count?: Prisma.IntFieldUpdateOperationsInput | number;
    h2Count?: Prisma.IntFieldUpdateOperationsInput | number;
    internalLinkCount?: Prisma.IntFieldUpdateOperationsInput | number;
    responseTimeMs?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    htmlBytes?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    hasStructuredData?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type CrawledPageCountOutputType = {
    issues: number;
};
export type CrawledPageCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    issues?: boolean | CrawledPageCountOutputTypeCountIssuesArgs;
};
export type CrawledPageCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CrawledPageCountOutputTypeSelect<ExtArgs> | null;
};
export type CrawledPageCountOutputTypeCountIssuesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AuditIssueWhereInput;
};
export type CrawledPageSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    auditId?: boolean;
    url?: boolean;
    statusCode?: boolean;
    title?: boolean;
    description?: boolean;
    canonical?: boolean;
    h1Count?: boolean;
    h2Count?: boolean;
    internalLinkCount?: boolean;
    responseTimeMs?: boolean;
    htmlBytes?: boolean;
    hasStructuredData?: boolean;
    createdAt?: boolean;
    audit?: boolean | Prisma.AuditDefaultArgs<ExtArgs>;
    issues?: boolean | Prisma.CrawledPage$issuesArgs<ExtArgs>;
    _count?: boolean | Prisma.CrawledPageCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["crawledPage"]>;
export type CrawledPageSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    auditId?: boolean;
    url?: boolean;
    statusCode?: boolean;
    title?: boolean;
    description?: boolean;
    canonical?: boolean;
    h1Count?: boolean;
    h2Count?: boolean;
    internalLinkCount?: boolean;
    responseTimeMs?: boolean;
    htmlBytes?: boolean;
    hasStructuredData?: boolean;
    createdAt?: boolean;
    audit?: boolean | Prisma.AuditDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["crawledPage"]>;
export type CrawledPageSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    auditId?: boolean;
    url?: boolean;
    statusCode?: boolean;
    title?: boolean;
    description?: boolean;
    canonical?: boolean;
    h1Count?: boolean;
    h2Count?: boolean;
    internalLinkCount?: boolean;
    responseTimeMs?: boolean;
    htmlBytes?: boolean;
    hasStructuredData?: boolean;
    createdAt?: boolean;
    audit?: boolean | Prisma.AuditDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["crawledPage"]>;
export type CrawledPageSelectScalar = {
    id?: boolean;
    auditId?: boolean;
    url?: boolean;
    statusCode?: boolean;
    title?: boolean;
    description?: boolean;
    canonical?: boolean;
    h1Count?: boolean;
    h2Count?: boolean;
    internalLinkCount?: boolean;
    responseTimeMs?: boolean;
    htmlBytes?: boolean;
    hasStructuredData?: boolean;
    createdAt?: boolean;
};
export type CrawledPageOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "auditId" | "url" | "statusCode" | "title" | "description" | "canonical" | "h1Count" | "h2Count" | "internalLinkCount" | "responseTimeMs" | "htmlBytes" | "hasStructuredData" | "createdAt", ExtArgs["result"]["crawledPage"]>;
export type CrawledPageInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    audit?: boolean | Prisma.AuditDefaultArgs<ExtArgs>;
    issues?: boolean | Prisma.CrawledPage$issuesArgs<ExtArgs>;
    _count?: boolean | Prisma.CrawledPageCountOutputTypeDefaultArgs<ExtArgs>;
};
export type CrawledPageIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    audit?: boolean | Prisma.AuditDefaultArgs<ExtArgs>;
};
export type CrawledPageIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    audit?: boolean | Prisma.AuditDefaultArgs<ExtArgs>;
};
export type $CrawledPagePayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "CrawledPage";
    objects: {
        audit: Prisma.$AuditPayload<ExtArgs>;
        issues: Prisma.$AuditIssuePayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        auditId: string;
        url: string;
        statusCode: number | null;
        title: string | null;
        description: string | null;
        canonical: string | null;
        h1Count: number;
        h2Count: number;
        internalLinkCount: number;
        responseTimeMs: number | null;
        htmlBytes: number | null;
        hasStructuredData: boolean;
        createdAt: Date;
    }, ExtArgs["result"]["crawledPage"]>;
    composites: {};
};
export type CrawledPageGetPayload<S extends boolean | null | undefined | CrawledPageDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$CrawledPagePayload, S>;
export type CrawledPageCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<CrawledPageFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: CrawledPageCountAggregateInputType | true;
};
export interface CrawledPageDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['CrawledPage'];
        meta: {
            name: 'CrawledPage';
        };
    };
    findUnique<T extends CrawledPageFindUniqueArgs>(args: Prisma.SelectSubset<T, CrawledPageFindUniqueArgs<ExtArgs>>): Prisma.Prisma__CrawledPageClient<runtime.Types.Result.GetResult<Prisma.$CrawledPagePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends CrawledPageFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, CrawledPageFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__CrawledPageClient<runtime.Types.Result.GetResult<Prisma.$CrawledPagePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends CrawledPageFindFirstArgs>(args?: Prisma.SelectSubset<T, CrawledPageFindFirstArgs<ExtArgs>>): Prisma.Prisma__CrawledPageClient<runtime.Types.Result.GetResult<Prisma.$CrawledPagePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends CrawledPageFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, CrawledPageFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__CrawledPageClient<runtime.Types.Result.GetResult<Prisma.$CrawledPagePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends CrawledPageFindManyArgs>(args?: Prisma.SelectSubset<T, CrawledPageFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CrawledPagePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends CrawledPageCreateArgs>(args: Prisma.SelectSubset<T, CrawledPageCreateArgs<ExtArgs>>): Prisma.Prisma__CrawledPageClient<runtime.Types.Result.GetResult<Prisma.$CrawledPagePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends CrawledPageCreateManyArgs>(args?: Prisma.SelectSubset<T, CrawledPageCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends CrawledPageCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, CrawledPageCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CrawledPagePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends CrawledPageDeleteArgs>(args: Prisma.SelectSubset<T, CrawledPageDeleteArgs<ExtArgs>>): Prisma.Prisma__CrawledPageClient<runtime.Types.Result.GetResult<Prisma.$CrawledPagePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends CrawledPageUpdateArgs>(args: Prisma.SelectSubset<T, CrawledPageUpdateArgs<ExtArgs>>): Prisma.Prisma__CrawledPageClient<runtime.Types.Result.GetResult<Prisma.$CrawledPagePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends CrawledPageDeleteManyArgs>(args?: Prisma.SelectSubset<T, CrawledPageDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends CrawledPageUpdateManyArgs>(args: Prisma.SelectSubset<T, CrawledPageUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends CrawledPageUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, CrawledPageUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CrawledPagePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends CrawledPageUpsertArgs>(args: Prisma.SelectSubset<T, CrawledPageUpsertArgs<ExtArgs>>): Prisma.Prisma__CrawledPageClient<runtime.Types.Result.GetResult<Prisma.$CrawledPagePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends CrawledPageCountArgs>(args?: Prisma.Subset<T, CrawledPageCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], CrawledPageCountAggregateOutputType> : number>;
    aggregate<T extends CrawledPageAggregateArgs>(args: Prisma.Subset<T, CrawledPageAggregateArgs>): Prisma.PrismaPromise<GetCrawledPageAggregateType<T>>;
    groupBy<T extends CrawledPageGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: CrawledPageGroupByArgs['orderBy'];
    } : {
        orderBy?: CrawledPageGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, CrawledPageGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCrawledPageGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: CrawledPageFieldRefs;
}
export interface Prisma__CrawledPageClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    audit<T extends Prisma.AuditDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.AuditDefaultArgs<ExtArgs>>): Prisma.Prisma__AuditClient<runtime.Types.Result.GetResult<Prisma.$AuditPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    issues<T extends Prisma.CrawledPage$issuesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.CrawledPage$issuesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AuditIssuePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface CrawledPageFieldRefs {
    readonly id: Prisma.FieldRef<"CrawledPage", 'String'>;
    readonly auditId: Prisma.FieldRef<"CrawledPage", 'String'>;
    readonly url: Prisma.FieldRef<"CrawledPage", 'String'>;
    readonly statusCode: Prisma.FieldRef<"CrawledPage", 'Int'>;
    readonly title: Prisma.FieldRef<"CrawledPage", 'String'>;
    readonly description: Prisma.FieldRef<"CrawledPage", 'String'>;
    readonly canonical: Prisma.FieldRef<"CrawledPage", 'String'>;
    readonly h1Count: Prisma.FieldRef<"CrawledPage", 'Int'>;
    readonly h2Count: Prisma.FieldRef<"CrawledPage", 'Int'>;
    readonly internalLinkCount: Prisma.FieldRef<"CrawledPage", 'Int'>;
    readonly responseTimeMs: Prisma.FieldRef<"CrawledPage", 'Int'>;
    readonly htmlBytes: Prisma.FieldRef<"CrawledPage", 'Int'>;
    readonly hasStructuredData: Prisma.FieldRef<"CrawledPage", 'Boolean'>;
    readonly createdAt: Prisma.FieldRef<"CrawledPage", 'DateTime'>;
}
export type CrawledPageFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CrawledPageSelect<ExtArgs> | null;
    omit?: Prisma.CrawledPageOmit<ExtArgs> | null;
    include?: Prisma.CrawledPageInclude<ExtArgs> | null;
    where: Prisma.CrawledPageWhereUniqueInput;
};
export type CrawledPageFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CrawledPageSelect<ExtArgs> | null;
    omit?: Prisma.CrawledPageOmit<ExtArgs> | null;
    include?: Prisma.CrawledPageInclude<ExtArgs> | null;
    where: Prisma.CrawledPageWhereUniqueInput;
};
export type CrawledPageFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CrawledPageSelect<ExtArgs> | null;
    omit?: Prisma.CrawledPageOmit<ExtArgs> | null;
    include?: Prisma.CrawledPageInclude<ExtArgs> | null;
    where?: Prisma.CrawledPageWhereInput;
    orderBy?: Prisma.CrawledPageOrderByWithRelationInput | Prisma.CrawledPageOrderByWithRelationInput[];
    cursor?: Prisma.CrawledPageWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.CrawledPageScalarFieldEnum | Prisma.CrawledPageScalarFieldEnum[];
};
export type CrawledPageFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CrawledPageSelect<ExtArgs> | null;
    omit?: Prisma.CrawledPageOmit<ExtArgs> | null;
    include?: Prisma.CrawledPageInclude<ExtArgs> | null;
    where?: Prisma.CrawledPageWhereInput;
    orderBy?: Prisma.CrawledPageOrderByWithRelationInput | Prisma.CrawledPageOrderByWithRelationInput[];
    cursor?: Prisma.CrawledPageWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.CrawledPageScalarFieldEnum | Prisma.CrawledPageScalarFieldEnum[];
};
export type CrawledPageFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CrawledPageSelect<ExtArgs> | null;
    omit?: Prisma.CrawledPageOmit<ExtArgs> | null;
    include?: Prisma.CrawledPageInclude<ExtArgs> | null;
    where?: Prisma.CrawledPageWhereInput;
    orderBy?: Prisma.CrawledPageOrderByWithRelationInput | Prisma.CrawledPageOrderByWithRelationInput[];
    cursor?: Prisma.CrawledPageWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.CrawledPageScalarFieldEnum | Prisma.CrawledPageScalarFieldEnum[];
};
export type CrawledPageCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CrawledPageSelect<ExtArgs> | null;
    omit?: Prisma.CrawledPageOmit<ExtArgs> | null;
    include?: Prisma.CrawledPageInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.CrawledPageCreateInput, Prisma.CrawledPageUncheckedCreateInput>;
};
export type CrawledPageCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.CrawledPageCreateManyInput | Prisma.CrawledPageCreateManyInput[];
    skipDuplicates?: boolean;
};
export type CrawledPageCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CrawledPageSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.CrawledPageOmit<ExtArgs> | null;
    data: Prisma.CrawledPageCreateManyInput | Prisma.CrawledPageCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.CrawledPageIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type CrawledPageUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CrawledPageSelect<ExtArgs> | null;
    omit?: Prisma.CrawledPageOmit<ExtArgs> | null;
    include?: Prisma.CrawledPageInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.CrawledPageUpdateInput, Prisma.CrawledPageUncheckedUpdateInput>;
    where: Prisma.CrawledPageWhereUniqueInput;
};
export type CrawledPageUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.CrawledPageUpdateManyMutationInput, Prisma.CrawledPageUncheckedUpdateManyInput>;
    where?: Prisma.CrawledPageWhereInput;
    limit?: number;
};
export type CrawledPageUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CrawledPageSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.CrawledPageOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.CrawledPageUpdateManyMutationInput, Prisma.CrawledPageUncheckedUpdateManyInput>;
    where?: Prisma.CrawledPageWhereInput;
    limit?: number;
    include?: Prisma.CrawledPageIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type CrawledPageUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CrawledPageSelect<ExtArgs> | null;
    omit?: Prisma.CrawledPageOmit<ExtArgs> | null;
    include?: Prisma.CrawledPageInclude<ExtArgs> | null;
    where: Prisma.CrawledPageWhereUniqueInput;
    create: Prisma.XOR<Prisma.CrawledPageCreateInput, Prisma.CrawledPageUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.CrawledPageUpdateInput, Prisma.CrawledPageUncheckedUpdateInput>;
};
export type CrawledPageDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CrawledPageSelect<ExtArgs> | null;
    omit?: Prisma.CrawledPageOmit<ExtArgs> | null;
    include?: Prisma.CrawledPageInclude<ExtArgs> | null;
    where: Prisma.CrawledPageWhereUniqueInput;
};
export type CrawledPageDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.CrawledPageWhereInput;
    limit?: number;
};
export type CrawledPage$issuesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AuditIssueSelect<ExtArgs> | null;
    omit?: Prisma.AuditIssueOmit<ExtArgs> | null;
    include?: Prisma.AuditIssueInclude<ExtArgs> | null;
    where?: Prisma.AuditIssueWhereInput;
    orderBy?: Prisma.AuditIssueOrderByWithRelationInput | Prisma.AuditIssueOrderByWithRelationInput[];
    cursor?: Prisma.AuditIssueWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.AuditIssueScalarFieldEnum | Prisma.AuditIssueScalarFieldEnum[];
};
export type CrawledPageDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CrawledPageSelect<ExtArgs> | null;
    omit?: Prisma.CrawledPageOmit<ExtArgs> | null;
    include?: Prisma.CrawledPageInclude<ExtArgs> | null;
};
