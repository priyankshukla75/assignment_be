import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
export type AuditModel = runtime.Types.Result.DefaultSelection<Prisma.$AuditPayload>;
export type AggregateAudit = {
    _count: AuditCountAggregateOutputType | null;
    _avg: AuditAvgAggregateOutputType | null;
    _sum: AuditSumAggregateOutputType | null;
    _min: AuditMinAggregateOutputType | null;
    _max: AuditMaxAggregateOutputType | null;
};
export type AuditAvgAggregateOutputType = {
    overallScore: number | null;
    attempts: number | null;
    priority: number | null;
};
export type AuditSumAggregateOutputType = {
    overallScore: number | null;
    attempts: number | null;
    priority: number | null;
};
export type AuditMinAggregateOutputType = {
    id: string | null;
    projectId: string | null;
    status: $Enums.AuditStatus | null;
    overallScore: number | null;
    error: string | null;
    attempts: number | null;
    priority: number | null;
    availableAt: Date | null;
    idempotencyKey: string | null;
    startedAt: Date | null;
    completedAt: Date | null;
    createdAt: Date | null;
};
export type AuditMaxAggregateOutputType = {
    id: string | null;
    projectId: string | null;
    status: $Enums.AuditStatus | null;
    overallScore: number | null;
    error: string | null;
    attempts: number | null;
    priority: number | null;
    availableAt: Date | null;
    idempotencyKey: string | null;
    startedAt: Date | null;
    completedAt: Date | null;
    createdAt: Date | null;
};
export type AuditCountAggregateOutputType = {
    id: number;
    projectId: number;
    status: number;
    overallScore: number;
    scoreBreakdown: number;
    performanceAnalysis: number;
    error: number;
    attempts: number;
    priority: number;
    availableAt: number;
    idempotencyKey: number;
    startedAt: number;
    completedAt: number;
    createdAt: number;
    _all: number;
};
export type AuditAvgAggregateInputType = {
    overallScore?: true;
    attempts?: true;
    priority?: true;
};
export type AuditSumAggregateInputType = {
    overallScore?: true;
    attempts?: true;
    priority?: true;
};
export type AuditMinAggregateInputType = {
    id?: true;
    projectId?: true;
    status?: true;
    overallScore?: true;
    error?: true;
    attempts?: true;
    priority?: true;
    availableAt?: true;
    idempotencyKey?: true;
    startedAt?: true;
    completedAt?: true;
    createdAt?: true;
};
export type AuditMaxAggregateInputType = {
    id?: true;
    projectId?: true;
    status?: true;
    overallScore?: true;
    error?: true;
    attempts?: true;
    priority?: true;
    availableAt?: true;
    idempotencyKey?: true;
    startedAt?: true;
    completedAt?: true;
    createdAt?: true;
};
export type AuditCountAggregateInputType = {
    id?: true;
    projectId?: true;
    status?: true;
    overallScore?: true;
    scoreBreakdown?: true;
    performanceAnalysis?: true;
    error?: true;
    attempts?: true;
    priority?: true;
    availableAt?: true;
    idempotencyKey?: true;
    startedAt?: true;
    completedAt?: true;
    createdAt?: true;
    _all?: true;
};
export type AuditAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AuditWhereInput;
    orderBy?: Prisma.AuditOrderByWithRelationInput | Prisma.AuditOrderByWithRelationInput[];
    cursor?: Prisma.AuditWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | AuditCountAggregateInputType;
    _avg?: AuditAvgAggregateInputType;
    _sum?: AuditSumAggregateInputType;
    _min?: AuditMinAggregateInputType;
    _max?: AuditMaxAggregateInputType;
};
export type GetAuditAggregateType<T extends AuditAggregateArgs> = {
    [P in keyof T & keyof AggregateAudit]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateAudit[P]> : Prisma.GetScalarType<T[P], AggregateAudit[P]>;
};
export type AuditGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AuditWhereInput;
    orderBy?: Prisma.AuditOrderByWithAggregationInput | Prisma.AuditOrderByWithAggregationInput[];
    by: Prisma.AuditScalarFieldEnum[] | Prisma.AuditScalarFieldEnum;
    having?: Prisma.AuditScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: AuditCountAggregateInputType | true;
    _avg?: AuditAvgAggregateInputType;
    _sum?: AuditSumAggregateInputType;
    _min?: AuditMinAggregateInputType;
    _max?: AuditMaxAggregateInputType;
};
export type AuditGroupByOutputType = {
    id: string;
    projectId: string;
    status: $Enums.AuditStatus;
    overallScore: number | null;
    scoreBreakdown: runtime.JsonValue | null;
    performanceAnalysis: runtime.JsonValue | null;
    error: string | null;
    attempts: number;
    priority: number;
    availableAt: Date;
    idempotencyKey: string | null;
    startedAt: Date | null;
    completedAt: Date | null;
    createdAt: Date;
    _count: AuditCountAggregateOutputType | null;
    _avg: AuditAvgAggregateOutputType | null;
    _sum: AuditSumAggregateOutputType | null;
    _min: AuditMinAggregateOutputType | null;
    _max: AuditMaxAggregateOutputType | null;
};
export type GetAuditGroupByPayload<T extends AuditGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<AuditGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof AuditGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], AuditGroupByOutputType[P]> : Prisma.GetScalarType<T[P], AuditGroupByOutputType[P]>;
}>>;
export type AuditWhereInput = {
    AND?: Prisma.AuditWhereInput | Prisma.AuditWhereInput[];
    OR?: Prisma.AuditWhereInput[];
    NOT?: Prisma.AuditWhereInput | Prisma.AuditWhereInput[];
    id?: Prisma.StringFilter<"Audit"> | string;
    projectId?: Prisma.StringFilter<"Audit"> | string;
    status?: Prisma.EnumAuditStatusFilter<"Audit"> | $Enums.AuditStatus;
    overallScore?: Prisma.IntNullableFilter<"Audit"> | number | null;
    scoreBreakdown?: Prisma.JsonNullableFilter<"Audit">;
    performanceAnalysis?: Prisma.JsonNullableFilter<"Audit">;
    error?: Prisma.StringNullableFilter<"Audit"> | string | null;
    attempts?: Prisma.IntFilter<"Audit"> | number;
    priority?: Prisma.IntFilter<"Audit"> | number;
    availableAt?: Prisma.DateTimeFilter<"Audit"> | Date | string;
    idempotencyKey?: Prisma.StringNullableFilter<"Audit"> | string | null;
    startedAt?: Prisma.DateTimeNullableFilter<"Audit"> | Date | string | null;
    completedAt?: Prisma.DateTimeNullableFilter<"Audit"> | Date | string | null;
    createdAt?: Prisma.DateTimeFilter<"Audit"> | Date | string;
    project?: Prisma.XOR<Prisma.ProjectScalarRelationFilter, Prisma.ProjectWhereInput>;
    pages?: Prisma.CrawledPageListRelationFilter;
    issues?: Prisma.AuditIssueListRelationFilter;
    recommendations?: Prisma.RecommendationListRelationFilter;
    reports?: Prisma.ReportListRelationFilter;
};
export type AuditOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    projectId?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    overallScore?: Prisma.SortOrderInput | Prisma.SortOrder;
    scoreBreakdown?: Prisma.SortOrderInput | Prisma.SortOrder;
    performanceAnalysis?: Prisma.SortOrderInput | Prisma.SortOrder;
    error?: Prisma.SortOrderInput | Prisma.SortOrder;
    attempts?: Prisma.SortOrder;
    priority?: Prisma.SortOrder;
    availableAt?: Prisma.SortOrder;
    idempotencyKey?: Prisma.SortOrderInput | Prisma.SortOrder;
    startedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    completedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    project?: Prisma.ProjectOrderByWithRelationInput;
    pages?: Prisma.CrawledPageOrderByRelationAggregateInput;
    issues?: Prisma.AuditIssueOrderByRelationAggregateInput;
    recommendations?: Prisma.RecommendationOrderByRelationAggregateInput;
    reports?: Prisma.ReportOrderByRelationAggregateInput;
};
export type AuditWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    idempotencyKey?: string;
    AND?: Prisma.AuditWhereInput | Prisma.AuditWhereInput[];
    OR?: Prisma.AuditWhereInput[];
    NOT?: Prisma.AuditWhereInput | Prisma.AuditWhereInput[];
    projectId?: Prisma.StringFilter<"Audit"> | string;
    status?: Prisma.EnumAuditStatusFilter<"Audit"> | $Enums.AuditStatus;
    overallScore?: Prisma.IntNullableFilter<"Audit"> | number | null;
    scoreBreakdown?: Prisma.JsonNullableFilter<"Audit">;
    performanceAnalysis?: Prisma.JsonNullableFilter<"Audit">;
    error?: Prisma.StringNullableFilter<"Audit"> | string | null;
    attempts?: Prisma.IntFilter<"Audit"> | number;
    priority?: Prisma.IntFilter<"Audit"> | number;
    availableAt?: Prisma.DateTimeFilter<"Audit"> | Date | string;
    startedAt?: Prisma.DateTimeNullableFilter<"Audit"> | Date | string | null;
    completedAt?: Prisma.DateTimeNullableFilter<"Audit"> | Date | string | null;
    createdAt?: Prisma.DateTimeFilter<"Audit"> | Date | string;
    project?: Prisma.XOR<Prisma.ProjectScalarRelationFilter, Prisma.ProjectWhereInput>;
    pages?: Prisma.CrawledPageListRelationFilter;
    issues?: Prisma.AuditIssueListRelationFilter;
    recommendations?: Prisma.RecommendationListRelationFilter;
    reports?: Prisma.ReportListRelationFilter;
}, "id" | "idempotencyKey">;
export type AuditOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    projectId?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    overallScore?: Prisma.SortOrderInput | Prisma.SortOrder;
    scoreBreakdown?: Prisma.SortOrderInput | Prisma.SortOrder;
    performanceAnalysis?: Prisma.SortOrderInput | Prisma.SortOrder;
    error?: Prisma.SortOrderInput | Prisma.SortOrder;
    attempts?: Prisma.SortOrder;
    priority?: Prisma.SortOrder;
    availableAt?: Prisma.SortOrder;
    idempotencyKey?: Prisma.SortOrderInput | Prisma.SortOrder;
    startedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    completedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    _count?: Prisma.AuditCountOrderByAggregateInput;
    _avg?: Prisma.AuditAvgOrderByAggregateInput;
    _max?: Prisma.AuditMaxOrderByAggregateInput;
    _min?: Prisma.AuditMinOrderByAggregateInput;
    _sum?: Prisma.AuditSumOrderByAggregateInput;
};
export type AuditScalarWhereWithAggregatesInput = {
    AND?: Prisma.AuditScalarWhereWithAggregatesInput | Prisma.AuditScalarWhereWithAggregatesInput[];
    OR?: Prisma.AuditScalarWhereWithAggregatesInput[];
    NOT?: Prisma.AuditScalarWhereWithAggregatesInput | Prisma.AuditScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"Audit"> | string;
    projectId?: Prisma.StringWithAggregatesFilter<"Audit"> | string;
    status?: Prisma.EnumAuditStatusWithAggregatesFilter<"Audit"> | $Enums.AuditStatus;
    overallScore?: Prisma.IntNullableWithAggregatesFilter<"Audit"> | number | null;
    scoreBreakdown?: Prisma.JsonNullableWithAggregatesFilter<"Audit">;
    performanceAnalysis?: Prisma.JsonNullableWithAggregatesFilter<"Audit">;
    error?: Prisma.StringNullableWithAggregatesFilter<"Audit"> | string | null;
    attempts?: Prisma.IntWithAggregatesFilter<"Audit"> | number;
    priority?: Prisma.IntWithAggregatesFilter<"Audit"> | number;
    availableAt?: Prisma.DateTimeWithAggregatesFilter<"Audit"> | Date | string;
    idempotencyKey?: Prisma.StringNullableWithAggregatesFilter<"Audit"> | string | null;
    startedAt?: Prisma.DateTimeNullableWithAggregatesFilter<"Audit"> | Date | string | null;
    completedAt?: Prisma.DateTimeNullableWithAggregatesFilter<"Audit"> | Date | string | null;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"Audit"> | Date | string;
};
export type AuditCreateInput = {
    id?: string;
    status?: $Enums.AuditStatus;
    overallScore?: number | null;
    scoreBreakdown?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    performanceAnalysis?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    error?: string | null;
    attempts?: number;
    priority?: number;
    availableAt?: Date | string;
    idempotencyKey?: string | null;
    startedAt?: Date | string | null;
    completedAt?: Date | string | null;
    createdAt?: Date | string;
    project: Prisma.ProjectCreateNestedOneWithoutAuditsInput;
    pages?: Prisma.CrawledPageCreateNestedManyWithoutAuditInput;
    issues?: Prisma.AuditIssueCreateNestedManyWithoutAuditInput;
    recommendations?: Prisma.RecommendationCreateNestedManyWithoutAuditInput;
    reports?: Prisma.ReportCreateNestedManyWithoutAuditInput;
};
export type AuditUncheckedCreateInput = {
    id?: string;
    projectId: string;
    status?: $Enums.AuditStatus;
    overallScore?: number | null;
    scoreBreakdown?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    performanceAnalysis?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    error?: string | null;
    attempts?: number;
    priority?: number;
    availableAt?: Date | string;
    idempotencyKey?: string | null;
    startedAt?: Date | string | null;
    completedAt?: Date | string | null;
    createdAt?: Date | string;
    pages?: Prisma.CrawledPageUncheckedCreateNestedManyWithoutAuditInput;
    issues?: Prisma.AuditIssueUncheckedCreateNestedManyWithoutAuditInput;
    recommendations?: Prisma.RecommendationUncheckedCreateNestedManyWithoutAuditInput;
    reports?: Prisma.ReportUncheckedCreateNestedManyWithoutAuditInput;
};
export type AuditUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumAuditStatusFieldUpdateOperationsInput | $Enums.AuditStatus;
    overallScore?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    scoreBreakdown?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    performanceAnalysis?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    error?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    attempts?: Prisma.IntFieldUpdateOperationsInput | number;
    priority?: Prisma.IntFieldUpdateOperationsInput | number;
    availableAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    idempotencyKey?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    startedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    project?: Prisma.ProjectUpdateOneRequiredWithoutAuditsNestedInput;
    pages?: Prisma.CrawledPageUpdateManyWithoutAuditNestedInput;
    issues?: Prisma.AuditIssueUpdateManyWithoutAuditNestedInput;
    recommendations?: Prisma.RecommendationUpdateManyWithoutAuditNestedInput;
    reports?: Prisma.ReportUpdateManyWithoutAuditNestedInput;
};
export type AuditUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    projectId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumAuditStatusFieldUpdateOperationsInput | $Enums.AuditStatus;
    overallScore?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    scoreBreakdown?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    performanceAnalysis?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    error?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    attempts?: Prisma.IntFieldUpdateOperationsInput | number;
    priority?: Prisma.IntFieldUpdateOperationsInput | number;
    availableAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    idempotencyKey?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    startedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    pages?: Prisma.CrawledPageUncheckedUpdateManyWithoutAuditNestedInput;
    issues?: Prisma.AuditIssueUncheckedUpdateManyWithoutAuditNestedInput;
    recommendations?: Prisma.RecommendationUncheckedUpdateManyWithoutAuditNestedInput;
    reports?: Prisma.ReportUncheckedUpdateManyWithoutAuditNestedInput;
};
export type AuditCreateManyInput = {
    id?: string;
    projectId: string;
    status?: $Enums.AuditStatus;
    overallScore?: number | null;
    scoreBreakdown?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    performanceAnalysis?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    error?: string | null;
    attempts?: number;
    priority?: number;
    availableAt?: Date | string;
    idempotencyKey?: string | null;
    startedAt?: Date | string | null;
    completedAt?: Date | string | null;
    createdAt?: Date | string;
};
export type AuditUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumAuditStatusFieldUpdateOperationsInput | $Enums.AuditStatus;
    overallScore?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    scoreBreakdown?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    performanceAnalysis?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    error?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    attempts?: Prisma.IntFieldUpdateOperationsInput | number;
    priority?: Prisma.IntFieldUpdateOperationsInput | number;
    availableAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    idempotencyKey?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    startedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AuditUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    projectId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumAuditStatusFieldUpdateOperationsInput | $Enums.AuditStatus;
    overallScore?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    scoreBreakdown?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    performanceAnalysis?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    error?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    attempts?: Prisma.IntFieldUpdateOperationsInput | number;
    priority?: Prisma.IntFieldUpdateOperationsInput | number;
    availableAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    idempotencyKey?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    startedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AuditListRelationFilter = {
    every?: Prisma.AuditWhereInput;
    some?: Prisma.AuditWhereInput;
    none?: Prisma.AuditWhereInput;
};
export type AuditOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type AuditCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    projectId?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    overallScore?: Prisma.SortOrder;
    scoreBreakdown?: Prisma.SortOrder;
    performanceAnalysis?: Prisma.SortOrder;
    error?: Prisma.SortOrder;
    attempts?: Prisma.SortOrder;
    priority?: Prisma.SortOrder;
    availableAt?: Prisma.SortOrder;
    idempotencyKey?: Prisma.SortOrder;
    startedAt?: Prisma.SortOrder;
    completedAt?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type AuditAvgOrderByAggregateInput = {
    overallScore?: Prisma.SortOrder;
    attempts?: Prisma.SortOrder;
    priority?: Prisma.SortOrder;
};
export type AuditMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    projectId?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    overallScore?: Prisma.SortOrder;
    error?: Prisma.SortOrder;
    attempts?: Prisma.SortOrder;
    priority?: Prisma.SortOrder;
    availableAt?: Prisma.SortOrder;
    idempotencyKey?: Prisma.SortOrder;
    startedAt?: Prisma.SortOrder;
    completedAt?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type AuditMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    projectId?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    overallScore?: Prisma.SortOrder;
    error?: Prisma.SortOrder;
    attempts?: Prisma.SortOrder;
    priority?: Prisma.SortOrder;
    availableAt?: Prisma.SortOrder;
    idempotencyKey?: Prisma.SortOrder;
    startedAt?: Prisma.SortOrder;
    completedAt?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type AuditSumOrderByAggregateInput = {
    overallScore?: Prisma.SortOrder;
    attempts?: Prisma.SortOrder;
    priority?: Prisma.SortOrder;
};
export type AuditScalarRelationFilter = {
    is?: Prisma.AuditWhereInput;
    isNot?: Prisma.AuditWhereInput;
};
export type AuditCreateNestedManyWithoutProjectInput = {
    create?: Prisma.XOR<Prisma.AuditCreateWithoutProjectInput, Prisma.AuditUncheckedCreateWithoutProjectInput> | Prisma.AuditCreateWithoutProjectInput[] | Prisma.AuditUncheckedCreateWithoutProjectInput[];
    connectOrCreate?: Prisma.AuditCreateOrConnectWithoutProjectInput | Prisma.AuditCreateOrConnectWithoutProjectInput[];
    createMany?: Prisma.AuditCreateManyProjectInputEnvelope;
    connect?: Prisma.AuditWhereUniqueInput | Prisma.AuditWhereUniqueInput[];
};
export type AuditUncheckedCreateNestedManyWithoutProjectInput = {
    create?: Prisma.XOR<Prisma.AuditCreateWithoutProjectInput, Prisma.AuditUncheckedCreateWithoutProjectInput> | Prisma.AuditCreateWithoutProjectInput[] | Prisma.AuditUncheckedCreateWithoutProjectInput[];
    connectOrCreate?: Prisma.AuditCreateOrConnectWithoutProjectInput | Prisma.AuditCreateOrConnectWithoutProjectInput[];
    createMany?: Prisma.AuditCreateManyProjectInputEnvelope;
    connect?: Prisma.AuditWhereUniqueInput | Prisma.AuditWhereUniqueInput[];
};
export type AuditUpdateManyWithoutProjectNestedInput = {
    create?: Prisma.XOR<Prisma.AuditCreateWithoutProjectInput, Prisma.AuditUncheckedCreateWithoutProjectInput> | Prisma.AuditCreateWithoutProjectInput[] | Prisma.AuditUncheckedCreateWithoutProjectInput[];
    connectOrCreate?: Prisma.AuditCreateOrConnectWithoutProjectInput | Prisma.AuditCreateOrConnectWithoutProjectInput[];
    upsert?: Prisma.AuditUpsertWithWhereUniqueWithoutProjectInput | Prisma.AuditUpsertWithWhereUniqueWithoutProjectInput[];
    createMany?: Prisma.AuditCreateManyProjectInputEnvelope;
    set?: Prisma.AuditWhereUniqueInput | Prisma.AuditWhereUniqueInput[];
    disconnect?: Prisma.AuditWhereUniqueInput | Prisma.AuditWhereUniqueInput[];
    delete?: Prisma.AuditWhereUniqueInput | Prisma.AuditWhereUniqueInput[];
    connect?: Prisma.AuditWhereUniqueInput | Prisma.AuditWhereUniqueInput[];
    update?: Prisma.AuditUpdateWithWhereUniqueWithoutProjectInput | Prisma.AuditUpdateWithWhereUniqueWithoutProjectInput[];
    updateMany?: Prisma.AuditUpdateManyWithWhereWithoutProjectInput | Prisma.AuditUpdateManyWithWhereWithoutProjectInput[];
    deleteMany?: Prisma.AuditScalarWhereInput | Prisma.AuditScalarWhereInput[];
};
export type AuditUncheckedUpdateManyWithoutProjectNestedInput = {
    create?: Prisma.XOR<Prisma.AuditCreateWithoutProjectInput, Prisma.AuditUncheckedCreateWithoutProjectInput> | Prisma.AuditCreateWithoutProjectInput[] | Prisma.AuditUncheckedCreateWithoutProjectInput[];
    connectOrCreate?: Prisma.AuditCreateOrConnectWithoutProjectInput | Prisma.AuditCreateOrConnectWithoutProjectInput[];
    upsert?: Prisma.AuditUpsertWithWhereUniqueWithoutProjectInput | Prisma.AuditUpsertWithWhereUniqueWithoutProjectInput[];
    createMany?: Prisma.AuditCreateManyProjectInputEnvelope;
    set?: Prisma.AuditWhereUniqueInput | Prisma.AuditWhereUniqueInput[];
    disconnect?: Prisma.AuditWhereUniqueInput | Prisma.AuditWhereUniqueInput[];
    delete?: Prisma.AuditWhereUniqueInput | Prisma.AuditWhereUniqueInput[];
    connect?: Prisma.AuditWhereUniqueInput | Prisma.AuditWhereUniqueInput[];
    update?: Prisma.AuditUpdateWithWhereUniqueWithoutProjectInput | Prisma.AuditUpdateWithWhereUniqueWithoutProjectInput[];
    updateMany?: Prisma.AuditUpdateManyWithWhereWithoutProjectInput | Prisma.AuditUpdateManyWithWhereWithoutProjectInput[];
    deleteMany?: Prisma.AuditScalarWhereInput | Prisma.AuditScalarWhereInput[];
};
export type EnumAuditStatusFieldUpdateOperationsInput = {
    set?: $Enums.AuditStatus;
};
export type AuditCreateNestedOneWithoutPagesInput = {
    create?: Prisma.XOR<Prisma.AuditCreateWithoutPagesInput, Prisma.AuditUncheckedCreateWithoutPagesInput>;
    connectOrCreate?: Prisma.AuditCreateOrConnectWithoutPagesInput;
    connect?: Prisma.AuditWhereUniqueInput;
};
export type AuditUpdateOneRequiredWithoutPagesNestedInput = {
    create?: Prisma.XOR<Prisma.AuditCreateWithoutPagesInput, Prisma.AuditUncheckedCreateWithoutPagesInput>;
    connectOrCreate?: Prisma.AuditCreateOrConnectWithoutPagesInput;
    upsert?: Prisma.AuditUpsertWithoutPagesInput;
    connect?: Prisma.AuditWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.AuditUpdateToOneWithWhereWithoutPagesInput, Prisma.AuditUpdateWithoutPagesInput>, Prisma.AuditUncheckedUpdateWithoutPagesInput>;
};
export type AuditCreateNestedOneWithoutIssuesInput = {
    create?: Prisma.XOR<Prisma.AuditCreateWithoutIssuesInput, Prisma.AuditUncheckedCreateWithoutIssuesInput>;
    connectOrCreate?: Prisma.AuditCreateOrConnectWithoutIssuesInput;
    connect?: Prisma.AuditWhereUniqueInput;
};
export type AuditUpdateOneRequiredWithoutIssuesNestedInput = {
    create?: Prisma.XOR<Prisma.AuditCreateWithoutIssuesInput, Prisma.AuditUncheckedCreateWithoutIssuesInput>;
    connectOrCreate?: Prisma.AuditCreateOrConnectWithoutIssuesInput;
    upsert?: Prisma.AuditUpsertWithoutIssuesInput;
    connect?: Prisma.AuditWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.AuditUpdateToOneWithWhereWithoutIssuesInput, Prisma.AuditUpdateWithoutIssuesInput>, Prisma.AuditUncheckedUpdateWithoutIssuesInput>;
};
export type AuditCreateNestedOneWithoutRecommendationsInput = {
    create?: Prisma.XOR<Prisma.AuditCreateWithoutRecommendationsInput, Prisma.AuditUncheckedCreateWithoutRecommendationsInput>;
    connectOrCreate?: Prisma.AuditCreateOrConnectWithoutRecommendationsInput;
    connect?: Prisma.AuditWhereUniqueInput;
};
export type AuditUpdateOneRequiredWithoutRecommendationsNestedInput = {
    create?: Prisma.XOR<Prisma.AuditCreateWithoutRecommendationsInput, Prisma.AuditUncheckedCreateWithoutRecommendationsInput>;
    connectOrCreate?: Prisma.AuditCreateOrConnectWithoutRecommendationsInput;
    upsert?: Prisma.AuditUpsertWithoutRecommendationsInput;
    connect?: Prisma.AuditWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.AuditUpdateToOneWithWhereWithoutRecommendationsInput, Prisma.AuditUpdateWithoutRecommendationsInput>, Prisma.AuditUncheckedUpdateWithoutRecommendationsInput>;
};
export type AuditCreateNestedOneWithoutReportsInput = {
    create?: Prisma.XOR<Prisma.AuditCreateWithoutReportsInput, Prisma.AuditUncheckedCreateWithoutReportsInput>;
    connectOrCreate?: Prisma.AuditCreateOrConnectWithoutReportsInput;
    connect?: Prisma.AuditWhereUniqueInput;
};
export type AuditUpdateOneRequiredWithoutReportsNestedInput = {
    create?: Prisma.XOR<Prisma.AuditCreateWithoutReportsInput, Prisma.AuditUncheckedCreateWithoutReportsInput>;
    connectOrCreate?: Prisma.AuditCreateOrConnectWithoutReportsInput;
    upsert?: Prisma.AuditUpsertWithoutReportsInput;
    connect?: Prisma.AuditWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.AuditUpdateToOneWithWhereWithoutReportsInput, Prisma.AuditUpdateWithoutReportsInput>, Prisma.AuditUncheckedUpdateWithoutReportsInput>;
};
export type AuditCreateWithoutProjectInput = {
    id?: string;
    status?: $Enums.AuditStatus;
    overallScore?: number | null;
    scoreBreakdown?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    performanceAnalysis?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    error?: string | null;
    attempts?: number;
    priority?: number;
    availableAt?: Date | string;
    idempotencyKey?: string | null;
    startedAt?: Date | string | null;
    completedAt?: Date | string | null;
    createdAt?: Date | string;
    pages?: Prisma.CrawledPageCreateNestedManyWithoutAuditInput;
    issues?: Prisma.AuditIssueCreateNestedManyWithoutAuditInput;
    recommendations?: Prisma.RecommendationCreateNestedManyWithoutAuditInput;
    reports?: Prisma.ReportCreateNestedManyWithoutAuditInput;
};
export type AuditUncheckedCreateWithoutProjectInput = {
    id?: string;
    status?: $Enums.AuditStatus;
    overallScore?: number | null;
    scoreBreakdown?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    performanceAnalysis?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    error?: string | null;
    attempts?: number;
    priority?: number;
    availableAt?: Date | string;
    idempotencyKey?: string | null;
    startedAt?: Date | string | null;
    completedAt?: Date | string | null;
    createdAt?: Date | string;
    pages?: Prisma.CrawledPageUncheckedCreateNestedManyWithoutAuditInput;
    issues?: Prisma.AuditIssueUncheckedCreateNestedManyWithoutAuditInput;
    recommendations?: Prisma.RecommendationUncheckedCreateNestedManyWithoutAuditInput;
    reports?: Prisma.ReportUncheckedCreateNestedManyWithoutAuditInput;
};
export type AuditCreateOrConnectWithoutProjectInput = {
    where: Prisma.AuditWhereUniqueInput;
    create: Prisma.XOR<Prisma.AuditCreateWithoutProjectInput, Prisma.AuditUncheckedCreateWithoutProjectInput>;
};
export type AuditCreateManyProjectInputEnvelope = {
    data: Prisma.AuditCreateManyProjectInput | Prisma.AuditCreateManyProjectInput[];
    skipDuplicates?: boolean;
};
export type AuditUpsertWithWhereUniqueWithoutProjectInput = {
    where: Prisma.AuditWhereUniqueInput;
    update: Prisma.XOR<Prisma.AuditUpdateWithoutProjectInput, Prisma.AuditUncheckedUpdateWithoutProjectInput>;
    create: Prisma.XOR<Prisma.AuditCreateWithoutProjectInput, Prisma.AuditUncheckedCreateWithoutProjectInput>;
};
export type AuditUpdateWithWhereUniqueWithoutProjectInput = {
    where: Prisma.AuditWhereUniqueInput;
    data: Prisma.XOR<Prisma.AuditUpdateWithoutProjectInput, Prisma.AuditUncheckedUpdateWithoutProjectInput>;
};
export type AuditUpdateManyWithWhereWithoutProjectInput = {
    where: Prisma.AuditScalarWhereInput;
    data: Prisma.XOR<Prisma.AuditUpdateManyMutationInput, Prisma.AuditUncheckedUpdateManyWithoutProjectInput>;
};
export type AuditScalarWhereInput = {
    AND?: Prisma.AuditScalarWhereInput | Prisma.AuditScalarWhereInput[];
    OR?: Prisma.AuditScalarWhereInput[];
    NOT?: Prisma.AuditScalarWhereInput | Prisma.AuditScalarWhereInput[];
    id?: Prisma.StringFilter<"Audit"> | string;
    projectId?: Prisma.StringFilter<"Audit"> | string;
    status?: Prisma.EnumAuditStatusFilter<"Audit"> | $Enums.AuditStatus;
    overallScore?: Prisma.IntNullableFilter<"Audit"> | number | null;
    scoreBreakdown?: Prisma.JsonNullableFilter<"Audit">;
    performanceAnalysis?: Prisma.JsonNullableFilter<"Audit">;
    error?: Prisma.StringNullableFilter<"Audit"> | string | null;
    attempts?: Prisma.IntFilter<"Audit"> | number;
    priority?: Prisma.IntFilter<"Audit"> | number;
    availableAt?: Prisma.DateTimeFilter<"Audit"> | Date | string;
    idempotencyKey?: Prisma.StringNullableFilter<"Audit"> | string | null;
    startedAt?: Prisma.DateTimeNullableFilter<"Audit"> | Date | string | null;
    completedAt?: Prisma.DateTimeNullableFilter<"Audit"> | Date | string | null;
    createdAt?: Prisma.DateTimeFilter<"Audit"> | Date | string;
};
export type AuditCreateWithoutPagesInput = {
    id?: string;
    status?: $Enums.AuditStatus;
    overallScore?: number | null;
    scoreBreakdown?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    performanceAnalysis?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    error?: string | null;
    attempts?: number;
    priority?: number;
    availableAt?: Date | string;
    idempotencyKey?: string | null;
    startedAt?: Date | string | null;
    completedAt?: Date | string | null;
    createdAt?: Date | string;
    project: Prisma.ProjectCreateNestedOneWithoutAuditsInput;
    issues?: Prisma.AuditIssueCreateNestedManyWithoutAuditInput;
    recommendations?: Prisma.RecommendationCreateNestedManyWithoutAuditInput;
    reports?: Prisma.ReportCreateNestedManyWithoutAuditInput;
};
export type AuditUncheckedCreateWithoutPagesInput = {
    id?: string;
    projectId: string;
    status?: $Enums.AuditStatus;
    overallScore?: number | null;
    scoreBreakdown?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    performanceAnalysis?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    error?: string | null;
    attempts?: number;
    priority?: number;
    availableAt?: Date | string;
    idempotencyKey?: string | null;
    startedAt?: Date | string | null;
    completedAt?: Date | string | null;
    createdAt?: Date | string;
    issues?: Prisma.AuditIssueUncheckedCreateNestedManyWithoutAuditInput;
    recommendations?: Prisma.RecommendationUncheckedCreateNestedManyWithoutAuditInput;
    reports?: Prisma.ReportUncheckedCreateNestedManyWithoutAuditInput;
};
export type AuditCreateOrConnectWithoutPagesInput = {
    where: Prisma.AuditWhereUniqueInput;
    create: Prisma.XOR<Prisma.AuditCreateWithoutPagesInput, Prisma.AuditUncheckedCreateWithoutPagesInput>;
};
export type AuditUpsertWithoutPagesInput = {
    update: Prisma.XOR<Prisma.AuditUpdateWithoutPagesInput, Prisma.AuditUncheckedUpdateWithoutPagesInput>;
    create: Prisma.XOR<Prisma.AuditCreateWithoutPagesInput, Prisma.AuditUncheckedCreateWithoutPagesInput>;
    where?: Prisma.AuditWhereInput;
};
export type AuditUpdateToOneWithWhereWithoutPagesInput = {
    where?: Prisma.AuditWhereInput;
    data: Prisma.XOR<Prisma.AuditUpdateWithoutPagesInput, Prisma.AuditUncheckedUpdateWithoutPagesInput>;
};
export type AuditUpdateWithoutPagesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumAuditStatusFieldUpdateOperationsInput | $Enums.AuditStatus;
    overallScore?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    scoreBreakdown?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    performanceAnalysis?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    error?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    attempts?: Prisma.IntFieldUpdateOperationsInput | number;
    priority?: Prisma.IntFieldUpdateOperationsInput | number;
    availableAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    idempotencyKey?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    startedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    project?: Prisma.ProjectUpdateOneRequiredWithoutAuditsNestedInput;
    issues?: Prisma.AuditIssueUpdateManyWithoutAuditNestedInput;
    recommendations?: Prisma.RecommendationUpdateManyWithoutAuditNestedInput;
    reports?: Prisma.ReportUpdateManyWithoutAuditNestedInput;
};
export type AuditUncheckedUpdateWithoutPagesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    projectId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumAuditStatusFieldUpdateOperationsInput | $Enums.AuditStatus;
    overallScore?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    scoreBreakdown?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    performanceAnalysis?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    error?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    attempts?: Prisma.IntFieldUpdateOperationsInput | number;
    priority?: Prisma.IntFieldUpdateOperationsInput | number;
    availableAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    idempotencyKey?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    startedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    issues?: Prisma.AuditIssueUncheckedUpdateManyWithoutAuditNestedInput;
    recommendations?: Prisma.RecommendationUncheckedUpdateManyWithoutAuditNestedInput;
    reports?: Prisma.ReportUncheckedUpdateManyWithoutAuditNestedInput;
};
export type AuditCreateWithoutIssuesInput = {
    id?: string;
    status?: $Enums.AuditStatus;
    overallScore?: number | null;
    scoreBreakdown?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    performanceAnalysis?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    error?: string | null;
    attempts?: number;
    priority?: number;
    availableAt?: Date | string;
    idempotencyKey?: string | null;
    startedAt?: Date | string | null;
    completedAt?: Date | string | null;
    createdAt?: Date | string;
    project: Prisma.ProjectCreateNestedOneWithoutAuditsInput;
    pages?: Prisma.CrawledPageCreateNestedManyWithoutAuditInput;
    recommendations?: Prisma.RecommendationCreateNestedManyWithoutAuditInput;
    reports?: Prisma.ReportCreateNestedManyWithoutAuditInput;
};
export type AuditUncheckedCreateWithoutIssuesInput = {
    id?: string;
    projectId: string;
    status?: $Enums.AuditStatus;
    overallScore?: number | null;
    scoreBreakdown?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    performanceAnalysis?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    error?: string | null;
    attempts?: number;
    priority?: number;
    availableAt?: Date | string;
    idempotencyKey?: string | null;
    startedAt?: Date | string | null;
    completedAt?: Date | string | null;
    createdAt?: Date | string;
    pages?: Prisma.CrawledPageUncheckedCreateNestedManyWithoutAuditInput;
    recommendations?: Prisma.RecommendationUncheckedCreateNestedManyWithoutAuditInput;
    reports?: Prisma.ReportUncheckedCreateNestedManyWithoutAuditInput;
};
export type AuditCreateOrConnectWithoutIssuesInput = {
    where: Prisma.AuditWhereUniqueInput;
    create: Prisma.XOR<Prisma.AuditCreateWithoutIssuesInput, Prisma.AuditUncheckedCreateWithoutIssuesInput>;
};
export type AuditUpsertWithoutIssuesInput = {
    update: Prisma.XOR<Prisma.AuditUpdateWithoutIssuesInput, Prisma.AuditUncheckedUpdateWithoutIssuesInput>;
    create: Prisma.XOR<Prisma.AuditCreateWithoutIssuesInput, Prisma.AuditUncheckedCreateWithoutIssuesInput>;
    where?: Prisma.AuditWhereInput;
};
export type AuditUpdateToOneWithWhereWithoutIssuesInput = {
    where?: Prisma.AuditWhereInput;
    data: Prisma.XOR<Prisma.AuditUpdateWithoutIssuesInput, Prisma.AuditUncheckedUpdateWithoutIssuesInput>;
};
export type AuditUpdateWithoutIssuesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumAuditStatusFieldUpdateOperationsInput | $Enums.AuditStatus;
    overallScore?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    scoreBreakdown?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    performanceAnalysis?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    error?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    attempts?: Prisma.IntFieldUpdateOperationsInput | number;
    priority?: Prisma.IntFieldUpdateOperationsInput | number;
    availableAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    idempotencyKey?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    startedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    project?: Prisma.ProjectUpdateOneRequiredWithoutAuditsNestedInput;
    pages?: Prisma.CrawledPageUpdateManyWithoutAuditNestedInput;
    recommendations?: Prisma.RecommendationUpdateManyWithoutAuditNestedInput;
    reports?: Prisma.ReportUpdateManyWithoutAuditNestedInput;
};
export type AuditUncheckedUpdateWithoutIssuesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    projectId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumAuditStatusFieldUpdateOperationsInput | $Enums.AuditStatus;
    overallScore?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    scoreBreakdown?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    performanceAnalysis?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    error?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    attempts?: Prisma.IntFieldUpdateOperationsInput | number;
    priority?: Prisma.IntFieldUpdateOperationsInput | number;
    availableAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    idempotencyKey?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    startedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    pages?: Prisma.CrawledPageUncheckedUpdateManyWithoutAuditNestedInput;
    recommendations?: Prisma.RecommendationUncheckedUpdateManyWithoutAuditNestedInput;
    reports?: Prisma.ReportUncheckedUpdateManyWithoutAuditNestedInput;
};
export type AuditCreateWithoutRecommendationsInput = {
    id?: string;
    status?: $Enums.AuditStatus;
    overallScore?: number | null;
    scoreBreakdown?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    performanceAnalysis?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    error?: string | null;
    attempts?: number;
    priority?: number;
    availableAt?: Date | string;
    idempotencyKey?: string | null;
    startedAt?: Date | string | null;
    completedAt?: Date | string | null;
    createdAt?: Date | string;
    project: Prisma.ProjectCreateNestedOneWithoutAuditsInput;
    pages?: Prisma.CrawledPageCreateNestedManyWithoutAuditInput;
    issues?: Prisma.AuditIssueCreateNestedManyWithoutAuditInput;
    reports?: Prisma.ReportCreateNestedManyWithoutAuditInput;
};
export type AuditUncheckedCreateWithoutRecommendationsInput = {
    id?: string;
    projectId: string;
    status?: $Enums.AuditStatus;
    overallScore?: number | null;
    scoreBreakdown?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    performanceAnalysis?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    error?: string | null;
    attempts?: number;
    priority?: number;
    availableAt?: Date | string;
    idempotencyKey?: string | null;
    startedAt?: Date | string | null;
    completedAt?: Date | string | null;
    createdAt?: Date | string;
    pages?: Prisma.CrawledPageUncheckedCreateNestedManyWithoutAuditInput;
    issues?: Prisma.AuditIssueUncheckedCreateNestedManyWithoutAuditInput;
    reports?: Prisma.ReportUncheckedCreateNestedManyWithoutAuditInput;
};
export type AuditCreateOrConnectWithoutRecommendationsInput = {
    where: Prisma.AuditWhereUniqueInput;
    create: Prisma.XOR<Prisma.AuditCreateWithoutRecommendationsInput, Prisma.AuditUncheckedCreateWithoutRecommendationsInput>;
};
export type AuditUpsertWithoutRecommendationsInput = {
    update: Prisma.XOR<Prisma.AuditUpdateWithoutRecommendationsInput, Prisma.AuditUncheckedUpdateWithoutRecommendationsInput>;
    create: Prisma.XOR<Prisma.AuditCreateWithoutRecommendationsInput, Prisma.AuditUncheckedCreateWithoutRecommendationsInput>;
    where?: Prisma.AuditWhereInput;
};
export type AuditUpdateToOneWithWhereWithoutRecommendationsInput = {
    where?: Prisma.AuditWhereInput;
    data: Prisma.XOR<Prisma.AuditUpdateWithoutRecommendationsInput, Prisma.AuditUncheckedUpdateWithoutRecommendationsInput>;
};
export type AuditUpdateWithoutRecommendationsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumAuditStatusFieldUpdateOperationsInput | $Enums.AuditStatus;
    overallScore?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    scoreBreakdown?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    performanceAnalysis?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    error?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    attempts?: Prisma.IntFieldUpdateOperationsInput | number;
    priority?: Prisma.IntFieldUpdateOperationsInput | number;
    availableAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    idempotencyKey?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    startedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    project?: Prisma.ProjectUpdateOneRequiredWithoutAuditsNestedInput;
    pages?: Prisma.CrawledPageUpdateManyWithoutAuditNestedInput;
    issues?: Prisma.AuditIssueUpdateManyWithoutAuditNestedInput;
    reports?: Prisma.ReportUpdateManyWithoutAuditNestedInput;
};
export type AuditUncheckedUpdateWithoutRecommendationsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    projectId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumAuditStatusFieldUpdateOperationsInput | $Enums.AuditStatus;
    overallScore?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    scoreBreakdown?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    performanceAnalysis?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    error?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    attempts?: Prisma.IntFieldUpdateOperationsInput | number;
    priority?: Prisma.IntFieldUpdateOperationsInput | number;
    availableAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    idempotencyKey?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    startedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    pages?: Prisma.CrawledPageUncheckedUpdateManyWithoutAuditNestedInput;
    issues?: Prisma.AuditIssueUncheckedUpdateManyWithoutAuditNestedInput;
    reports?: Prisma.ReportUncheckedUpdateManyWithoutAuditNestedInput;
};
export type AuditCreateWithoutReportsInput = {
    id?: string;
    status?: $Enums.AuditStatus;
    overallScore?: number | null;
    scoreBreakdown?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    performanceAnalysis?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    error?: string | null;
    attempts?: number;
    priority?: number;
    availableAt?: Date | string;
    idempotencyKey?: string | null;
    startedAt?: Date | string | null;
    completedAt?: Date | string | null;
    createdAt?: Date | string;
    project: Prisma.ProjectCreateNestedOneWithoutAuditsInput;
    pages?: Prisma.CrawledPageCreateNestedManyWithoutAuditInput;
    issues?: Prisma.AuditIssueCreateNestedManyWithoutAuditInput;
    recommendations?: Prisma.RecommendationCreateNestedManyWithoutAuditInput;
};
export type AuditUncheckedCreateWithoutReportsInput = {
    id?: string;
    projectId: string;
    status?: $Enums.AuditStatus;
    overallScore?: number | null;
    scoreBreakdown?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    performanceAnalysis?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    error?: string | null;
    attempts?: number;
    priority?: number;
    availableAt?: Date | string;
    idempotencyKey?: string | null;
    startedAt?: Date | string | null;
    completedAt?: Date | string | null;
    createdAt?: Date | string;
    pages?: Prisma.CrawledPageUncheckedCreateNestedManyWithoutAuditInput;
    issues?: Prisma.AuditIssueUncheckedCreateNestedManyWithoutAuditInput;
    recommendations?: Prisma.RecommendationUncheckedCreateNestedManyWithoutAuditInput;
};
export type AuditCreateOrConnectWithoutReportsInput = {
    where: Prisma.AuditWhereUniqueInput;
    create: Prisma.XOR<Prisma.AuditCreateWithoutReportsInput, Prisma.AuditUncheckedCreateWithoutReportsInput>;
};
export type AuditUpsertWithoutReportsInput = {
    update: Prisma.XOR<Prisma.AuditUpdateWithoutReportsInput, Prisma.AuditUncheckedUpdateWithoutReportsInput>;
    create: Prisma.XOR<Prisma.AuditCreateWithoutReportsInput, Prisma.AuditUncheckedCreateWithoutReportsInput>;
    where?: Prisma.AuditWhereInput;
};
export type AuditUpdateToOneWithWhereWithoutReportsInput = {
    where?: Prisma.AuditWhereInput;
    data: Prisma.XOR<Prisma.AuditUpdateWithoutReportsInput, Prisma.AuditUncheckedUpdateWithoutReportsInput>;
};
export type AuditUpdateWithoutReportsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumAuditStatusFieldUpdateOperationsInput | $Enums.AuditStatus;
    overallScore?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    scoreBreakdown?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    performanceAnalysis?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    error?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    attempts?: Prisma.IntFieldUpdateOperationsInput | number;
    priority?: Prisma.IntFieldUpdateOperationsInput | number;
    availableAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    idempotencyKey?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    startedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    project?: Prisma.ProjectUpdateOneRequiredWithoutAuditsNestedInput;
    pages?: Prisma.CrawledPageUpdateManyWithoutAuditNestedInput;
    issues?: Prisma.AuditIssueUpdateManyWithoutAuditNestedInput;
    recommendations?: Prisma.RecommendationUpdateManyWithoutAuditNestedInput;
};
export type AuditUncheckedUpdateWithoutReportsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    projectId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumAuditStatusFieldUpdateOperationsInput | $Enums.AuditStatus;
    overallScore?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    scoreBreakdown?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    performanceAnalysis?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    error?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    attempts?: Prisma.IntFieldUpdateOperationsInput | number;
    priority?: Prisma.IntFieldUpdateOperationsInput | number;
    availableAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    idempotencyKey?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    startedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    pages?: Prisma.CrawledPageUncheckedUpdateManyWithoutAuditNestedInput;
    issues?: Prisma.AuditIssueUncheckedUpdateManyWithoutAuditNestedInput;
    recommendations?: Prisma.RecommendationUncheckedUpdateManyWithoutAuditNestedInput;
};
export type AuditCreateManyProjectInput = {
    id?: string;
    status?: $Enums.AuditStatus;
    overallScore?: number | null;
    scoreBreakdown?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    performanceAnalysis?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    error?: string | null;
    attempts?: number;
    priority?: number;
    availableAt?: Date | string;
    idempotencyKey?: string | null;
    startedAt?: Date | string | null;
    completedAt?: Date | string | null;
    createdAt?: Date | string;
};
export type AuditUpdateWithoutProjectInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumAuditStatusFieldUpdateOperationsInput | $Enums.AuditStatus;
    overallScore?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    scoreBreakdown?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    performanceAnalysis?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    error?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    attempts?: Prisma.IntFieldUpdateOperationsInput | number;
    priority?: Prisma.IntFieldUpdateOperationsInput | number;
    availableAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    idempotencyKey?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    startedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    pages?: Prisma.CrawledPageUpdateManyWithoutAuditNestedInput;
    issues?: Prisma.AuditIssueUpdateManyWithoutAuditNestedInput;
    recommendations?: Prisma.RecommendationUpdateManyWithoutAuditNestedInput;
    reports?: Prisma.ReportUpdateManyWithoutAuditNestedInput;
};
export type AuditUncheckedUpdateWithoutProjectInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumAuditStatusFieldUpdateOperationsInput | $Enums.AuditStatus;
    overallScore?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    scoreBreakdown?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    performanceAnalysis?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    error?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    attempts?: Prisma.IntFieldUpdateOperationsInput | number;
    priority?: Prisma.IntFieldUpdateOperationsInput | number;
    availableAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    idempotencyKey?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    startedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    pages?: Prisma.CrawledPageUncheckedUpdateManyWithoutAuditNestedInput;
    issues?: Prisma.AuditIssueUncheckedUpdateManyWithoutAuditNestedInput;
    recommendations?: Prisma.RecommendationUncheckedUpdateManyWithoutAuditNestedInput;
    reports?: Prisma.ReportUncheckedUpdateManyWithoutAuditNestedInput;
};
export type AuditUncheckedUpdateManyWithoutProjectInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumAuditStatusFieldUpdateOperationsInput | $Enums.AuditStatus;
    overallScore?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    scoreBreakdown?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    performanceAnalysis?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    error?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    attempts?: Prisma.IntFieldUpdateOperationsInput | number;
    priority?: Prisma.IntFieldUpdateOperationsInput | number;
    availableAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    idempotencyKey?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    startedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AuditCountOutputType = {
    pages: number;
    issues: number;
    recommendations: number;
    reports: number;
};
export type AuditCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    pages?: boolean | AuditCountOutputTypeCountPagesArgs;
    issues?: boolean | AuditCountOutputTypeCountIssuesArgs;
    recommendations?: boolean | AuditCountOutputTypeCountRecommendationsArgs;
    reports?: boolean | AuditCountOutputTypeCountReportsArgs;
};
export type AuditCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AuditCountOutputTypeSelect<ExtArgs> | null;
};
export type AuditCountOutputTypeCountPagesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.CrawledPageWhereInput;
};
export type AuditCountOutputTypeCountIssuesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AuditIssueWhereInput;
};
export type AuditCountOutputTypeCountRecommendationsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.RecommendationWhereInput;
};
export type AuditCountOutputTypeCountReportsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ReportWhereInput;
};
export type AuditSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    projectId?: boolean;
    status?: boolean;
    overallScore?: boolean;
    scoreBreakdown?: boolean;
    performanceAnalysis?: boolean;
    error?: boolean;
    attempts?: boolean;
    priority?: boolean;
    availableAt?: boolean;
    idempotencyKey?: boolean;
    startedAt?: boolean;
    completedAt?: boolean;
    createdAt?: boolean;
    project?: boolean | Prisma.ProjectDefaultArgs<ExtArgs>;
    pages?: boolean | Prisma.Audit$pagesArgs<ExtArgs>;
    issues?: boolean | Prisma.Audit$issuesArgs<ExtArgs>;
    recommendations?: boolean | Prisma.Audit$recommendationsArgs<ExtArgs>;
    reports?: boolean | Prisma.Audit$reportsArgs<ExtArgs>;
    _count?: boolean | Prisma.AuditCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["audit"]>;
export type AuditSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    projectId?: boolean;
    status?: boolean;
    overallScore?: boolean;
    scoreBreakdown?: boolean;
    performanceAnalysis?: boolean;
    error?: boolean;
    attempts?: boolean;
    priority?: boolean;
    availableAt?: boolean;
    idempotencyKey?: boolean;
    startedAt?: boolean;
    completedAt?: boolean;
    createdAt?: boolean;
    project?: boolean | Prisma.ProjectDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["audit"]>;
export type AuditSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    projectId?: boolean;
    status?: boolean;
    overallScore?: boolean;
    scoreBreakdown?: boolean;
    performanceAnalysis?: boolean;
    error?: boolean;
    attempts?: boolean;
    priority?: boolean;
    availableAt?: boolean;
    idempotencyKey?: boolean;
    startedAt?: boolean;
    completedAt?: boolean;
    createdAt?: boolean;
    project?: boolean | Prisma.ProjectDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["audit"]>;
export type AuditSelectScalar = {
    id?: boolean;
    projectId?: boolean;
    status?: boolean;
    overallScore?: boolean;
    scoreBreakdown?: boolean;
    performanceAnalysis?: boolean;
    error?: boolean;
    attempts?: boolean;
    priority?: boolean;
    availableAt?: boolean;
    idempotencyKey?: boolean;
    startedAt?: boolean;
    completedAt?: boolean;
    createdAt?: boolean;
};
export type AuditOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "projectId" | "status" | "overallScore" | "scoreBreakdown" | "performanceAnalysis" | "error" | "attempts" | "priority" | "availableAt" | "idempotencyKey" | "startedAt" | "completedAt" | "createdAt", ExtArgs["result"]["audit"]>;
export type AuditInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    project?: boolean | Prisma.ProjectDefaultArgs<ExtArgs>;
    pages?: boolean | Prisma.Audit$pagesArgs<ExtArgs>;
    issues?: boolean | Prisma.Audit$issuesArgs<ExtArgs>;
    recommendations?: boolean | Prisma.Audit$recommendationsArgs<ExtArgs>;
    reports?: boolean | Prisma.Audit$reportsArgs<ExtArgs>;
    _count?: boolean | Prisma.AuditCountOutputTypeDefaultArgs<ExtArgs>;
};
export type AuditIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    project?: boolean | Prisma.ProjectDefaultArgs<ExtArgs>;
};
export type AuditIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    project?: boolean | Prisma.ProjectDefaultArgs<ExtArgs>;
};
export type $AuditPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Audit";
    objects: {
        project: Prisma.$ProjectPayload<ExtArgs>;
        pages: Prisma.$CrawledPagePayload<ExtArgs>[];
        issues: Prisma.$AuditIssuePayload<ExtArgs>[];
        recommendations: Prisma.$RecommendationPayload<ExtArgs>[];
        reports: Prisma.$ReportPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        projectId: string;
        status: $Enums.AuditStatus;
        overallScore: number | null;
        scoreBreakdown: runtime.JsonValue | null;
        performanceAnalysis: runtime.JsonValue | null;
        error: string | null;
        attempts: number;
        priority: number;
        availableAt: Date;
        idempotencyKey: string | null;
        startedAt: Date | null;
        completedAt: Date | null;
        createdAt: Date;
    }, ExtArgs["result"]["audit"]>;
    composites: {};
};
export type AuditGetPayload<S extends boolean | null | undefined | AuditDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$AuditPayload, S>;
export type AuditCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<AuditFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: AuditCountAggregateInputType | true;
};
export interface AuditDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Audit'];
        meta: {
            name: 'Audit';
        };
    };
    findUnique<T extends AuditFindUniqueArgs>(args: Prisma.SelectSubset<T, AuditFindUniqueArgs<ExtArgs>>): Prisma.Prisma__AuditClient<runtime.Types.Result.GetResult<Prisma.$AuditPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends AuditFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, AuditFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__AuditClient<runtime.Types.Result.GetResult<Prisma.$AuditPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends AuditFindFirstArgs>(args?: Prisma.SelectSubset<T, AuditFindFirstArgs<ExtArgs>>): Prisma.Prisma__AuditClient<runtime.Types.Result.GetResult<Prisma.$AuditPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends AuditFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, AuditFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__AuditClient<runtime.Types.Result.GetResult<Prisma.$AuditPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends AuditFindManyArgs>(args?: Prisma.SelectSubset<T, AuditFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AuditPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends AuditCreateArgs>(args: Prisma.SelectSubset<T, AuditCreateArgs<ExtArgs>>): Prisma.Prisma__AuditClient<runtime.Types.Result.GetResult<Prisma.$AuditPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends AuditCreateManyArgs>(args?: Prisma.SelectSubset<T, AuditCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends AuditCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, AuditCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AuditPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends AuditDeleteArgs>(args: Prisma.SelectSubset<T, AuditDeleteArgs<ExtArgs>>): Prisma.Prisma__AuditClient<runtime.Types.Result.GetResult<Prisma.$AuditPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends AuditUpdateArgs>(args: Prisma.SelectSubset<T, AuditUpdateArgs<ExtArgs>>): Prisma.Prisma__AuditClient<runtime.Types.Result.GetResult<Prisma.$AuditPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends AuditDeleteManyArgs>(args?: Prisma.SelectSubset<T, AuditDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends AuditUpdateManyArgs>(args: Prisma.SelectSubset<T, AuditUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends AuditUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, AuditUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AuditPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends AuditUpsertArgs>(args: Prisma.SelectSubset<T, AuditUpsertArgs<ExtArgs>>): Prisma.Prisma__AuditClient<runtime.Types.Result.GetResult<Prisma.$AuditPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends AuditCountArgs>(args?: Prisma.Subset<T, AuditCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], AuditCountAggregateOutputType> : number>;
    aggregate<T extends AuditAggregateArgs>(args: Prisma.Subset<T, AuditAggregateArgs>): Prisma.PrismaPromise<GetAuditAggregateType<T>>;
    groupBy<T extends AuditGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: AuditGroupByArgs['orderBy'];
    } : {
        orderBy?: AuditGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, AuditGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAuditGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: AuditFieldRefs;
}
export interface Prisma__AuditClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    project<T extends Prisma.ProjectDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ProjectDefaultArgs<ExtArgs>>): Prisma.Prisma__ProjectClient<runtime.Types.Result.GetResult<Prisma.$ProjectPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    pages<T extends Prisma.Audit$pagesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Audit$pagesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CrawledPagePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    issues<T extends Prisma.Audit$issuesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Audit$issuesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AuditIssuePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    recommendations<T extends Prisma.Audit$recommendationsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Audit$recommendationsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$RecommendationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    reports<T extends Prisma.Audit$reportsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Audit$reportsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ReportPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface AuditFieldRefs {
    readonly id: Prisma.FieldRef<"Audit", 'String'>;
    readonly projectId: Prisma.FieldRef<"Audit", 'String'>;
    readonly status: Prisma.FieldRef<"Audit", 'AuditStatus'>;
    readonly overallScore: Prisma.FieldRef<"Audit", 'Int'>;
    readonly scoreBreakdown: Prisma.FieldRef<"Audit", 'Json'>;
    readonly performanceAnalysis: Prisma.FieldRef<"Audit", 'Json'>;
    readonly error: Prisma.FieldRef<"Audit", 'String'>;
    readonly attempts: Prisma.FieldRef<"Audit", 'Int'>;
    readonly priority: Prisma.FieldRef<"Audit", 'Int'>;
    readonly availableAt: Prisma.FieldRef<"Audit", 'DateTime'>;
    readonly idempotencyKey: Prisma.FieldRef<"Audit", 'String'>;
    readonly startedAt: Prisma.FieldRef<"Audit", 'DateTime'>;
    readonly completedAt: Prisma.FieldRef<"Audit", 'DateTime'>;
    readonly createdAt: Prisma.FieldRef<"Audit", 'DateTime'>;
}
export type AuditFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AuditSelect<ExtArgs> | null;
    omit?: Prisma.AuditOmit<ExtArgs> | null;
    include?: Prisma.AuditInclude<ExtArgs> | null;
    where: Prisma.AuditWhereUniqueInput;
};
export type AuditFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AuditSelect<ExtArgs> | null;
    omit?: Prisma.AuditOmit<ExtArgs> | null;
    include?: Prisma.AuditInclude<ExtArgs> | null;
    where: Prisma.AuditWhereUniqueInput;
};
export type AuditFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AuditSelect<ExtArgs> | null;
    omit?: Prisma.AuditOmit<ExtArgs> | null;
    include?: Prisma.AuditInclude<ExtArgs> | null;
    where?: Prisma.AuditWhereInput;
    orderBy?: Prisma.AuditOrderByWithRelationInput | Prisma.AuditOrderByWithRelationInput[];
    cursor?: Prisma.AuditWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.AuditScalarFieldEnum | Prisma.AuditScalarFieldEnum[];
};
export type AuditFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AuditSelect<ExtArgs> | null;
    omit?: Prisma.AuditOmit<ExtArgs> | null;
    include?: Prisma.AuditInclude<ExtArgs> | null;
    where?: Prisma.AuditWhereInput;
    orderBy?: Prisma.AuditOrderByWithRelationInput | Prisma.AuditOrderByWithRelationInput[];
    cursor?: Prisma.AuditWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.AuditScalarFieldEnum | Prisma.AuditScalarFieldEnum[];
};
export type AuditFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AuditSelect<ExtArgs> | null;
    omit?: Prisma.AuditOmit<ExtArgs> | null;
    include?: Prisma.AuditInclude<ExtArgs> | null;
    where?: Prisma.AuditWhereInput;
    orderBy?: Prisma.AuditOrderByWithRelationInput | Prisma.AuditOrderByWithRelationInput[];
    cursor?: Prisma.AuditWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.AuditScalarFieldEnum | Prisma.AuditScalarFieldEnum[];
};
export type AuditCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AuditSelect<ExtArgs> | null;
    omit?: Prisma.AuditOmit<ExtArgs> | null;
    include?: Prisma.AuditInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.AuditCreateInput, Prisma.AuditUncheckedCreateInput>;
};
export type AuditCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.AuditCreateManyInput | Prisma.AuditCreateManyInput[];
    skipDuplicates?: boolean;
};
export type AuditCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AuditSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.AuditOmit<ExtArgs> | null;
    data: Prisma.AuditCreateManyInput | Prisma.AuditCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.AuditIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type AuditUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AuditSelect<ExtArgs> | null;
    omit?: Prisma.AuditOmit<ExtArgs> | null;
    include?: Prisma.AuditInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.AuditUpdateInput, Prisma.AuditUncheckedUpdateInput>;
    where: Prisma.AuditWhereUniqueInput;
};
export type AuditUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.AuditUpdateManyMutationInput, Prisma.AuditUncheckedUpdateManyInput>;
    where?: Prisma.AuditWhereInput;
    limit?: number;
};
export type AuditUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AuditSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.AuditOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.AuditUpdateManyMutationInput, Prisma.AuditUncheckedUpdateManyInput>;
    where?: Prisma.AuditWhereInput;
    limit?: number;
    include?: Prisma.AuditIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type AuditUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AuditSelect<ExtArgs> | null;
    omit?: Prisma.AuditOmit<ExtArgs> | null;
    include?: Prisma.AuditInclude<ExtArgs> | null;
    where: Prisma.AuditWhereUniqueInput;
    create: Prisma.XOR<Prisma.AuditCreateInput, Prisma.AuditUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.AuditUpdateInput, Prisma.AuditUncheckedUpdateInput>;
};
export type AuditDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AuditSelect<ExtArgs> | null;
    omit?: Prisma.AuditOmit<ExtArgs> | null;
    include?: Prisma.AuditInclude<ExtArgs> | null;
    where: Prisma.AuditWhereUniqueInput;
};
export type AuditDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AuditWhereInput;
    limit?: number;
};
export type Audit$pagesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type Audit$issuesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type Audit$recommendationsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.RecommendationSelect<ExtArgs> | null;
    omit?: Prisma.RecommendationOmit<ExtArgs> | null;
    include?: Prisma.RecommendationInclude<ExtArgs> | null;
    where?: Prisma.RecommendationWhereInput;
    orderBy?: Prisma.RecommendationOrderByWithRelationInput | Prisma.RecommendationOrderByWithRelationInput[];
    cursor?: Prisma.RecommendationWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.RecommendationScalarFieldEnum | Prisma.RecommendationScalarFieldEnum[];
};
export type Audit$reportsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ReportSelect<ExtArgs> | null;
    omit?: Prisma.ReportOmit<ExtArgs> | null;
    include?: Prisma.ReportInclude<ExtArgs> | null;
    where?: Prisma.ReportWhereInput;
    orderBy?: Prisma.ReportOrderByWithRelationInput | Prisma.ReportOrderByWithRelationInput[];
    cursor?: Prisma.ReportWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ReportScalarFieldEnum | Prisma.ReportScalarFieldEnum[];
};
export type AuditDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AuditSelect<ExtArgs> | null;
    omit?: Prisma.AuditOmit<ExtArgs> | null;
    include?: Prisma.AuditInclude<ExtArgs> | null;
};
