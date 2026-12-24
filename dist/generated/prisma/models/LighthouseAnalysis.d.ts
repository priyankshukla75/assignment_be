import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
export type LighthouseAnalysisModel = runtime.Types.Result.DefaultSelection<Prisma.$LighthouseAnalysisPayload>;
export type AggregateLighthouseAnalysis = {
    _count: LighthouseAnalysisCountAggregateOutputType | null;
    _avg: LighthouseAnalysisAvgAggregateOutputType | null;
    _sum: LighthouseAnalysisSumAggregateOutputType | null;
    _min: LighthouseAnalysisMinAggregateOutputType | null;
    _max: LighthouseAnalysisMaxAggregateOutputType | null;
};
export type LighthouseAnalysisAvgAggregateOutputType = {
    progress: number | null;
    performanceScore: number | null;
    accessibilityScore: number | null;
    bestPracticesScore: number | null;
    seoScore: number | null;
};
export type LighthouseAnalysisSumAggregateOutputType = {
    progress: number | null;
    performanceScore: number | null;
    accessibilityScore: number | null;
    bestPracticesScore: number | null;
    seoScore: number | null;
};
export type LighthouseAnalysisMinAggregateOutputType = {
    id: string | null;
    userId: string | null;
    url: string | null;
    device: $Enums.LighthouseDevice | null;
    status: $Enums.LighthouseAnalysisStatus | null;
    progress: number | null;
    performanceScore: number | null;
    accessibilityScore: number | null;
    bestPracticesScore: number | null;
    seoScore: number | null;
    errorMessage: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
    completedAt: Date | null;
};
export type LighthouseAnalysisMaxAggregateOutputType = {
    id: string | null;
    userId: string | null;
    url: string | null;
    device: $Enums.LighthouseDevice | null;
    status: $Enums.LighthouseAnalysisStatus | null;
    progress: number | null;
    performanceScore: number | null;
    accessibilityScore: number | null;
    bestPracticesScore: number | null;
    seoScore: number | null;
    errorMessage: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
    completedAt: Date | null;
};
export type LighthouseAnalysisCountAggregateOutputType = {
    id: number;
    userId: number;
    url: number;
    device: number;
    status: number;
    progress: number;
    performanceScore: number;
    accessibilityScore: number;
    bestPracticesScore: number;
    seoScore: number;
    metrics: number;
    audits: number;
    aiRecommendations: number;
    errorMessage: number;
    createdAt: number;
    updatedAt: number;
    completedAt: number;
    _all: number;
};
export type LighthouseAnalysisAvgAggregateInputType = {
    progress?: true;
    performanceScore?: true;
    accessibilityScore?: true;
    bestPracticesScore?: true;
    seoScore?: true;
};
export type LighthouseAnalysisSumAggregateInputType = {
    progress?: true;
    performanceScore?: true;
    accessibilityScore?: true;
    bestPracticesScore?: true;
    seoScore?: true;
};
export type LighthouseAnalysisMinAggregateInputType = {
    id?: true;
    userId?: true;
    url?: true;
    device?: true;
    status?: true;
    progress?: true;
    performanceScore?: true;
    accessibilityScore?: true;
    bestPracticesScore?: true;
    seoScore?: true;
    errorMessage?: true;
    createdAt?: true;
    updatedAt?: true;
    completedAt?: true;
};
export type LighthouseAnalysisMaxAggregateInputType = {
    id?: true;
    userId?: true;
    url?: true;
    device?: true;
    status?: true;
    progress?: true;
    performanceScore?: true;
    accessibilityScore?: true;
    bestPracticesScore?: true;
    seoScore?: true;
    errorMessage?: true;
    createdAt?: true;
    updatedAt?: true;
    completedAt?: true;
};
export type LighthouseAnalysisCountAggregateInputType = {
    id?: true;
    userId?: true;
    url?: true;
    device?: true;
    status?: true;
    progress?: true;
    performanceScore?: true;
    accessibilityScore?: true;
    bestPracticesScore?: true;
    seoScore?: true;
    metrics?: true;
    audits?: true;
    aiRecommendations?: true;
    errorMessage?: true;
    createdAt?: true;
    updatedAt?: true;
    completedAt?: true;
    _all?: true;
};
export type LighthouseAnalysisAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.LighthouseAnalysisWhereInput;
    orderBy?: Prisma.LighthouseAnalysisOrderByWithRelationInput | Prisma.LighthouseAnalysisOrderByWithRelationInput[];
    cursor?: Prisma.LighthouseAnalysisWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | LighthouseAnalysisCountAggregateInputType;
    _avg?: LighthouseAnalysisAvgAggregateInputType;
    _sum?: LighthouseAnalysisSumAggregateInputType;
    _min?: LighthouseAnalysisMinAggregateInputType;
    _max?: LighthouseAnalysisMaxAggregateInputType;
};
export type GetLighthouseAnalysisAggregateType<T extends LighthouseAnalysisAggregateArgs> = {
    [P in keyof T & keyof AggregateLighthouseAnalysis]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateLighthouseAnalysis[P]> : Prisma.GetScalarType<T[P], AggregateLighthouseAnalysis[P]>;
};
export type LighthouseAnalysisGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.LighthouseAnalysisWhereInput;
    orderBy?: Prisma.LighthouseAnalysisOrderByWithAggregationInput | Prisma.LighthouseAnalysisOrderByWithAggregationInput[];
    by: Prisma.LighthouseAnalysisScalarFieldEnum[] | Prisma.LighthouseAnalysisScalarFieldEnum;
    having?: Prisma.LighthouseAnalysisScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: LighthouseAnalysisCountAggregateInputType | true;
    _avg?: LighthouseAnalysisAvgAggregateInputType;
    _sum?: LighthouseAnalysisSumAggregateInputType;
    _min?: LighthouseAnalysisMinAggregateInputType;
    _max?: LighthouseAnalysisMaxAggregateInputType;
};
export type LighthouseAnalysisGroupByOutputType = {
    id: string;
    userId: string;
    url: string;
    device: $Enums.LighthouseDevice;
    status: $Enums.LighthouseAnalysisStatus;
    progress: number;
    performanceScore: number | null;
    accessibilityScore: number | null;
    bestPracticesScore: number | null;
    seoScore: number | null;
    metrics: runtime.JsonValue | null;
    audits: runtime.JsonValue | null;
    aiRecommendations: runtime.JsonValue | null;
    errorMessage: string | null;
    createdAt: Date;
    updatedAt: Date;
    completedAt: Date | null;
    _count: LighthouseAnalysisCountAggregateOutputType | null;
    _avg: LighthouseAnalysisAvgAggregateOutputType | null;
    _sum: LighthouseAnalysisSumAggregateOutputType | null;
    _min: LighthouseAnalysisMinAggregateOutputType | null;
    _max: LighthouseAnalysisMaxAggregateOutputType | null;
};
export type GetLighthouseAnalysisGroupByPayload<T extends LighthouseAnalysisGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<LighthouseAnalysisGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof LighthouseAnalysisGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], LighthouseAnalysisGroupByOutputType[P]> : Prisma.GetScalarType<T[P], LighthouseAnalysisGroupByOutputType[P]>;
}>>;
export type LighthouseAnalysisWhereInput = {
    AND?: Prisma.LighthouseAnalysisWhereInput | Prisma.LighthouseAnalysisWhereInput[];
    OR?: Prisma.LighthouseAnalysisWhereInput[];
    NOT?: Prisma.LighthouseAnalysisWhereInput | Prisma.LighthouseAnalysisWhereInput[];
    id?: Prisma.StringFilter<"LighthouseAnalysis"> | string;
    userId?: Prisma.StringFilter<"LighthouseAnalysis"> | string;
    url?: Prisma.StringFilter<"LighthouseAnalysis"> | string;
    device?: Prisma.EnumLighthouseDeviceFilter<"LighthouseAnalysis"> | $Enums.LighthouseDevice;
    status?: Prisma.EnumLighthouseAnalysisStatusFilter<"LighthouseAnalysis"> | $Enums.LighthouseAnalysisStatus;
    progress?: Prisma.IntFilter<"LighthouseAnalysis"> | number;
    performanceScore?: Prisma.IntNullableFilter<"LighthouseAnalysis"> | number | null;
    accessibilityScore?: Prisma.IntNullableFilter<"LighthouseAnalysis"> | number | null;
    bestPracticesScore?: Prisma.IntNullableFilter<"LighthouseAnalysis"> | number | null;
    seoScore?: Prisma.IntNullableFilter<"LighthouseAnalysis"> | number | null;
    metrics?: Prisma.JsonNullableFilter<"LighthouseAnalysis">;
    audits?: Prisma.JsonNullableFilter<"LighthouseAnalysis">;
    aiRecommendations?: Prisma.JsonNullableFilter<"LighthouseAnalysis">;
    errorMessage?: Prisma.StringNullableFilter<"LighthouseAnalysis"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"LighthouseAnalysis"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"LighthouseAnalysis"> | Date | string;
    completedAt?: Prisma.DateTimeNullableFilter<"LighthouseAnalysis"> | Date | string | null;
    user?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
};
export type LighthouseAnalysisOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    url?: Prisma.SortOrder;
    device?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    progress?: Prisma.SortOrder;
    performanceScore?: Prisma.SortOrderInput | Prisma.SortOrder;
    accessibilityScore?: Prisma.SortOrderInput | Prisma.SortOrder;
    bestPracticesScore?: Prisma.SortOrderInput | Prisma.SortOrder;
    seoScore?: Prisma.SortOrderInput | Prisma.SortOrder;
    metrics?: Prisma.SortOrderInput | Prisma.SortOrder;
    audits?: Prisma.SortOrderInput | Prisma.SortOrder;
    aiRecommendations?: Prisma.SortOrderInput | Prisma.SortOrder;
    errorMessage?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    completedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    user?: Prisma.UserOrderByWithRelationInput;
};
export type LighthouseAnalysisWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.LighthouseAnalysisWhereInput | Prisma.LighthouseAnalysisWhereInput[];
    OR?: Prisma.LighthouseAnalysisWhereInput[];
    NOT?: Prisma.LighthouseAnalysisWhereInput | Prisma.LighthouseAnalysisWhereInput[];
    userId?: Prisma.StringFilter<"LighthouseAnalysis"> | string;
    url?: Prisma.StringFilter<"LighthouseAnalysis"> | string;
    device?: Prisma.EnumLighthouseDeviceFilter<"LighthouseAnalysis"> | $Enums.LighthouseDevice;
    status?: Prisma.EnumLighthouseAnalysisStatusFilter<"LighthouseAnalysis"> | $Enums.LighthouseAnalysisStatus;
    progress?: Prisma.IntFilter<"LighthouseAnalysis"> | number;
    performanceScore?: Prisma.IntNullableFilter<"LighthouseAnalysis"> | number | null;
    accessibilityScore?: Prisma.IntNullableFilter<"LighthouseAnalysis"> | number | null;
    bestPracticesScore?: Prisma.IntNullableFilter<"LighthouseAnalysis"> | number | null;
    seoScore?: Prisma.IntNullableFilter<"LighthouseAnalysis"> | number | null;
    metrics?: Prisma.JsonNullableFilter<"LighthouseAnalysis">;
    audits?: Prisma.JsonNullableFilter<"LighthouseAnalysis">;
    aiRecommendations?: Prisma.JsonNullableFilter<"LighthouseAnalysis">;
    errorMessage?: Prisma.StringNullableFilter<"LighthouseAnalysis"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"LighthouseAnalysis"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"LighthouseAnalysis"> | Date | string;
    completedAt?: Prisma.DateTimeNullableFilter<"LighthouseAnalysis"> | Date | string | null;
    user?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
}, "id">;
export type LighthouseAnalysisOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    url?: Prisma.SortOrder;
    device?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    progress?: Prisma.SortOrder;
    performanceScore?: Prisma.SortOrderInput | Prisma.SortOrder;
    accessibilityScore?: Prisma.SortOrderInput | Prisma.SortOrder;
    bestPracticesScore?: Prisma.SortOrderInput | Prisma.SortOrder;
    seoScore?: Prisma.SortOrderInput | Prisma.SortOrder;
    metrics?: Prisma.SortOrderInput | Prisma.SortOrder;
    audits?: Prisma.SortOrderInput | Prisma.SortOrder;
    aiRecommendations?: Prisma.SortOrderInput | Prisma.SortOrder;
    errorMessage?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    completedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.LighthouseAnalysisCountOrderByAggregateInput;
    _avg?: Prisma.LighthouseAnalysisAvgOrderByAggregateInput;
    _max?: Prisma.LighthouseAnalysisMaxOrderByAggregateInput;
    _min?: Prisma.LighthouseAnalysisMinOrderByAggregateInput;
    _sum?: Prisma.LighthouseAnalysisSumOrderByAggregateInput;
};
export type LighthouseAnalysisScalarWhereWithAggregatesInput = {
    AND?: Prisma.LighthouseAnalysisScalarWhereWithAggregatesInput | Prisma.LighthouseAnalysisScalarWhereWithAggregatesInput[];
    OR?: Prisma.LighthouseAnalysisScalarWhereWithAggregatesInput[];
    NOT?: Prisma.LighthouseAnalysisScalarWhereWithAggregatesInput | Prisma.LighthouseAnalysisScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"LighthouseAnalysis"> | string;
    userId?: Prisma.StringWithAggregatesFilter<"LighthouseAnalysis"> | string;
    url?: Prisma.StringWithAggregatesFilter<"LighthouseAnalysis"> | string;
    device?: Prisma.EnumLighthouseDeviceWithAggregatesFilter<"LighthouseAnalysis"> | $Enums.LighthouseDevice;
    status?: Prisma.EnumLighthouseAnalysisStatusWithAggregatesFilter<"LighthouseAnalysis"> | $Enums.LighthouseAnalysisStatus;
    progress?: Prisma.IntWithAggregatesFilter<"LighthouseAnalysis"> | number;
    performanceScore?: Prisma.IntNullableWithAggregatesFilter<"LighthouseAnalysis"> | number | null;
    accessibilityScore?: Prisma.IntNullableWithAggregatesFilter<"LighthouseAnalysis"> | number | null;
    bestPracticesScore?: Prisma.IntNullableWithAggregatesFilter<"LighthouseAnalysis"> | number | null;
    seoScore?: Prisma.IntNullableWithAggregatesFilter<"LighthouseAnalysis"> | number | null;
    metrics?: Prisma.JsonNullableWithAggregatesFilter<"LighthouseAnalysis">;
    audits?: Prisma.JsonNullableWithAggregatesFilter<"LighthouseAnalysis">;
    aiRecommendations?: Prisma.JsonNullableWithAggregatesFilter<"LighthouseAnalysis">;
    errorMessage?: Prisma.StringNullableWithAggregatesFilter<"LighthouseAnalysis"> | string | null;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"LighthouseAnalysis"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"LighthouseAnalysis"> | Date | string;
    completedAt?: Prisma.DateTimeNullableWithAggregatesFilter<"LighthouseAnalysis"> | Date | string | null;
};
export type LighthouseAnalysisCreateInput = {
    id?: string;
    url: string;
    device: $Enums.LighthouseDevice;
    status?: $Enums.LighthouseAnalysisStatus;
    progress?: number;
    performanceScore?: number | null;
    accessibilityScore?: number | null;
    bestPracticesScore?: number | null;
    seoScore?: number | null;
    metrics?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    audits?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    aiRecommendations?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    errorMessage?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    completedAt?: Date | string | null;
    user: Prisma.UserCreateNestedOneWithoutLighthouseAnalysesInput;
};
export type LighthouseAnalysisUncheckedCreateInput = {
    id?: string;
    userId: string;
    url: string;
    device: $Enums.LighthouseDevice;
    status?: $Enums.LighthouseAnalysisStatus;
    progress?: number;
    performanceScore?: number | null;
    accessibilityScore?: number | null;
    bestPracticesScore?: number | null;
    seoScore?: number | null;
    metrics?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    audits?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    aiRecommendations?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    errorMessage?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    completedAt?: Date | string | null;
};
export type LighthouseAnalysisUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    url?: Prisma.StringFieldUpdateOperationsInput | string;
    device?: Prisma.EnumLighthouseDeviceFieldUpdateOperationsInput | $Enums.LighthouseDevice;
    status?: Prisma.EnumLighthouseAnalysisStatusFieldUpdateOperationsInput | $Enums.LighthouseAnalysisStatus;
    progress?: Prisma.IntFieldUpdateOperationsInput | number;
    performanceScore?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    accessibilityScore?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    bestPracticesScore?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    seoScore?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    metrics?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    audits?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    aiRecommendations?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    errorMessage?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    user?: Prisma.UserUpdateOneRequiredWithoutLighthouseAnalysesNestedInput;
};
export type LighthouseAnalysisUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    url?: Prisma.StringFieldUpdateOperationsInput | string;
    device?: Prisma.EnumLighthouseDeviceFieldUpdateOperationsInput | $Enums.LighthouseDevice;
    status?: Prisma.EnumLighthouseAnalysisStatusFieldUpdateOperationsInput | $Enums.LighthouseAnalysisStatus;
    progress?: Prisma.IntFieldUpdateOperationsInput | number;
    performanceScore?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    accessibilityScore?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    bestPracticesScore?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    seoScore?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    metrics?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    audits?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    aiRecommendations?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    errorMessage?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type LighthouseAnalysisCreateManyInput = {
    id?: string;
    userId: string;
    url: string;
    device: $Enums.LighthouseDevice;
    status?: $Enums.LighthouseAnalysisStatus;
    progress?: number;
    performanceScore?: number | null;
    accessibilityScore?: number | null;
    bestPracticesScore?: number | null;
    seoScore?: number | null;
    metrics?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    audits?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    aiRecommendations?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    errorMessage?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    completedAt?: Date | string | null;
};
export type LighthouseAnalysisUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    url?: Prisma.StringFieldUpdateOperationsInput | string;
    device?: Prisma.EnumLighthouseDeviceFieldUpdateOperationsInput | $Enums.LighthouseDevice;
    status?: Prisma.EnumLighthouseAnalysisStatusFieldUpdateOperationsInput | $Enums.LighthouseAnalysisStatus;
    progress?: Prisma.IntFieldUpdateOperationsInput | number;
    performanceScore?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    accessibilityScore?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    bestPracticesScore?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    seoScore?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    metrics?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    audits?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    aiRecommendations?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    errorMessage?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type LighthouseAnalysisUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    url?: Prisma.StringFieldUpdateOperationsInput | string;
    device?: Prisma.EnumLighthouseDeviceFieldUpdateOperationsInput | $Enums.LighthouseDevice;
    status?: Prisma.EnumLighthouseAnalysisStatusFieldUpdateOperationsInput | $Enums.LighthouseAnalysisStatus;
    progress?: Prisma.IntFieldUpdateOperationsInput | number;
    performanceScore?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    accessibilityScore?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    bestPracticesScore?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    seoScore?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    metrics?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    audits?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    aiRecommendations?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    errorMessage?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type LighthouseAnalysisListRelationFilter = {
    every?: Prisma.LighthouseAnalysisWhereInput;
    some?: Prisma.LighthouseAnalysisWhereInput;
    none?: Prisma.LighthouseAnalysisWhereInput;
};
export type LighthouseAnalysisOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type LighthouseAnalysisCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    url?: Prisma.SortOrder;
    device?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    progress?: Prisma.SortOrder;
    performanceScore?: Prisma.SortOrder;
    accessibilityScore?: Prisma.SortOrder;
    bestPracticesScore?: Prisma.SortOrder;
    seoScore?: Prisma.SortOrder;
    metrics?: Prisma.SortOrder;
    audits?: Prisma.SortOrder;
    aiRecommendations?: Prisma.SortOrder;
    errorMessage?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    completedAt?: Prisma.SortOrder;
};
export type LighthouseAnalysisAvgOrderByAggregateInput = {
    progress?: Prisma.SortOrder;
    performanceScore?: Prisma.SortOrder;
    accessibilityScore?: Prisma.SortOrder;
    bestPracticesScore?: Prisma.SortOrder;
    seoScore?: Prisma.SortOrder;
};
export type LighthouseAnalysisMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    url?: Prisma.SortOrder;
    device?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    progress?: Prisma.SortOrder;
    performanceScore?: Prisma.SortOrder;
    accessibilityScore?: Prisma.SortOrder;
    bestPracticesScore?: Prisma.SortOrder;
    seoScore?: Prisma.SortOrder;
    errorMessage?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    completedAt?: Prisma.SortOrder;
};
export type LighthouseAnalysisMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    url?: Prisma.SortOrder;
    device?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    progress?: Prisma.SortOrder;
    performanceScore?: Prisma.SortOrder;
    accessibilityScore?: Prisma.SortOrder;
    bestPracticesScore?: Prisma.SortOrder;
    seoScore?: Prisma.SortOrder;
    errorMessage?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    completedAt?: Prisma.SortOrder;
};
export type LighthouseAnalysisSumOrderByAggregateInput = {
    progress?: Prisma.SortOrder;
    performanceScore?: Prisma.SortOrder;
    accessibilityScore?: Prisma.SortOrder;
    bestPracticesScore?: Prisma.SortOrder;
    seoScore?: Prisma.SortOrder;
};
export type LighthouseAnalysisCreateNestedManyWithoutUserInput = {
    create?: Prisma.XOR<Prisma.LighthouseAnalysisCreateWithoutUserInput, Prisma.LighthouseAnalysisUncheckedCreateWithoutUserInput> | Prisma.LighthouseAnalysisCreateWithoutUserInput[] | Prisma.LighthouseAnalysisUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.LighthouseAnalysisCreateOrConnectWithoutUserInput | Prisma.LighthouseAnalysisCreateOrConnectWithoutUserInput[];
    createMany?: Prisma.LighthouseAnalysisCreateManyUserInputEnvelope;
    connect?: Prisma.LighthouseAnalysisWhereUniqueInput | Prisma.LighthouseAnalysisWhereUniqueInput[];
};
export type LighthouseAnalysisUncheckedCreateNestedManyWithoutUserInput = {
    create?: Prisma.XOR<Prisma.LighthouseAnalysisCreateWithoutUserInput, Prisma.LighthouseAnalysisUncheckedCreateWithoutUserInput> | Prisma.LighthouseAnalysisCreateWithoutUserInput[] | Prisma.LighthouseAnalysisUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.LighthouseAnalysisCreateOrConnectWithoutUserInput | Prisma.LighthouseAnalysisCreateOrConnectWithoutUserInput[];
    createMany?: Prisma.LighthouseAnalysisCreateManyUserInputEnvelope;
    connect?: Prisma.LighthouseAnalysisWhereUniqueInput | Prisma.LighthouseAnalysisWhereUniqueInput[];
};
export type LighthouseAnalysisUpdateManyWithoutUserNestedInput = {
    create?: Prisma.XOR<Prisma.LighthouseAnalysisCreateWithoutUserInput, Prisma.LighthouseAnalysisUncheckedCreateWithoutUserInput> | Prisma.LighthouseAnalysisCreateWithoutUserInput[] | Prisma.LighthouseAnalysisUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.LighthouseAnalysisCreateOrConnectWithoutUserInput | Prisma.LighthouseAnalysisCreateOrConnectWithoutUserInput[];
    upsert?: Prisma.LighthouseAnalysisUpsertWithWhereUniqueWithoutUserInput | Prisma.LighthouseAnalysisUpsertWithWhereUniqueWithoutUserInput[];
    createMany?: Prisma.LighthouseAnalysisCreateManyUserInputEnvelope;
    set?: Prisma.LighthouseAnalysisWhereUniqueInput | Prisma.LighthouseAnalysisWhereUniqueInput[];
    disconnect?: Prisma.LighthouseAnalysisWhereUniqueInput | Prisma.LighthouseAnalysisWhereUniqueInput[];
    delete?: Prisma.LighthouseAnalysisWhereUniqueInput | Prisma.LighthouseAnalysisWhereUniqueInput[];
    connect?: Prisma.LighthouseAnalysisWhereUniqueInput | Prisma.LighthouseAnalysisWhereUniqueInput[];
    update?: Prisma.LighthouseAnalysisUpdateWithWhereUniqueWithoutUserInput | Prisma.LighthouseAnalysisUpdateWithWhereUniqueWithoutUserInput[];
    updateMany?: Prisma.LighthouseAnalysisUpdateManyWithWhereWithoutUserInput | Prisma.LighthouseAnalysisUpdateManyWithWhereWithoutUserInput[];
    deleteMany?: Prisma.LighthouseAnalysisScalarWhereInput | Prisma.LighthouseAnalysisScalarWhereInput[];
};
export type LighthouseAnalysisUncheckedUpdateManyWithoutUserNestedInput = {
    create?: Prisma.XOR<Prisma.LighthouseAnalysisCreateWithoutUserInput, Prisma.LighthouseAnalysisUncheckedCreateWithoutUserInput> | Prisma.LighthouseAnalysisCreateWithoutUserInput[] | Prisma.LighthouseAnalysisUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.LighthouseAnalysisCreateOrConnectWithoutUserInput | Prisma.LighthouseAnalysisCreateOrConnectWithoutUserInput[];
    upsert?: Prisma.LighthouseAnalysisUpsertWithWhereUniqueWithoutUserInput | Prisma.LighthouseAnalysisUpsertWithWhereUniqueWithoutUserInput[];
    createMany?: Prisma.LighthouseAnalysisCreateManyUserInputEnvelope;
    set?: Prisma.LighthouseAnalysisWhereUniqueInput | Prisma.LighthouseAnalysisWhereUniqueInput[];
    disconnect?: Prisma.LighthouseAnalysisWhereUniqueInput | Prisma.LighthouseAnalysisWhereUniqueInput[];
    delete?: Prisma.LighthouseAnalysisWhereUniqueInput | Prisma.LighthouseAnalysisWhereUniqueInput[];
    connect?: Prisma.LighthouseAnalysisWhereUniqueInput | Prisma.LighthouseAnalysisWhereUniqueInput[];
    update?: Prisma.LighthouseAnalysisUpdateWithWhereUniqueWithoutUserInput | Prisma.LighthouseAnalysisUpdateWithWhereUniqueWithoutUserInput[];
    updateMany?: Prisma.LighthouseAnalysisUpdateManyWithWhereWithoutUserInput | Prisma.LighthouseAnalysisUpdateManyWithWhereWithoutUserInput[];
    deleteMany?: Prisma.LighthouseAnalysisScalarWhereInput | Prisma.LighthouseAnalysisScalarWhereInput[];
};
export type EnumLighthouseDeviceFieldUpdateOperationsInput = {
    set?: $Enums.LighthouseDevice;
};
export type EnumLighthouseAnalysisStatusFieldUpdateOperationsInput = {
    set?: $Enums.LighthouseAnalysisStatus;
};
export type IntFieldUpdateOperationsInput = {
    set?: number;
    increment?: number;
    decrement?: number;
    multiply?: number;
    divide?: number;
};
export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null;
    increment?: number;
    decrement?: number;
    multiply?: number;
    divide?: number;
};
export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null;
};
export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null;
};
export type LighthouseAnalysisCreateWithoutUserInput = {
    id?: string;
    url: string;
    device: $Enums.LighthouseDevice;
    status?: $Enums.LighthouseAnalysisStatus;
    progress?: number;
    performanceScore?: number | null;
    accessibilityScore?: number | null;
    bestPracticesScore?: number | null;
    seoScore?: number | null;
    metrics?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    audits?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    aiRecommendations?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    errorMessage?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    completedAt?: Date | string | null;
};
export type LighthouseAnalysisUncheckedCreateWithoutUserInput = {
    id?: string;
    url: string;
    device: $Enums.LighthouseDevice;
    status?: $Enums.LighthouseAnalysisStatus;
    progress?: number;
    performanceScore?: number | null;
    accessibilityScore?: number | null;
    bestPracticesScore?: number | null;
    seoScore?: number | null;
    metrics?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    audits?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    aiRecommendations?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    errorMessage?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    completedAt?: Date | string | null;
};
export type LighthouseAnalysisCreateOrConnectWithoutUserInput = {
    where: Prisma.LighthouseAnalysisWhereUniqueInput;
    create: Prisma.XOR<Prisma.LighthouseAnalysisCreateWithoutUserInput, Prisma.LighthouseAnalysisUncheckedCreateWithoutUserInput>;
};
export type LighthouseAnalysisCreateManyUserInputEnvelope = {
    data: Prisma.LighthouseAnalysisCreateManyUserInput | Prisma.LighthouseAnalysisCreateManyUserInput[];
    skipDuplicates?: boolean;
};
export type LighthouseAnalysisUpsertWithWhereUniqueWithoutUserInput = {
    where: Prisma.LighthouseAnalysisWhereUniqueInput;
    update: Prisma.XOR<Prisma.LighthouseAnalysisUpdateWithoutUserInput, Prisma.LighthouseAnalysisUncheckedUpdateWithoutUserInput>;
    create: Prisma.XOR<Prisma.LighthouseAnalysisCreateWithoutUserInput, Prisma.LighthouseAnalysisUncheckedCreateWithoutUserInput>;
};
export type LighthouseAnalysisUpdateWithWhereUniqueWithoutUserInput = {
    where: Prisma.LighthouseAnalysisWhereUniqueInput;
    data: Prisma.XOR<Prisma.LighthouseAnalysisUpdateWithoutUserInput, Prisma.LighthouseAnalysisUncheckedUpdateWithoutUserInput>;
};
export type LighthouseAnalysisUpdateManyWithWhereWithoutUserInput = {
    where: Prisma.LighthouseAnalysisScalarWhereInput;
    data: Prisma.XOR<Prisma.LighthouseAnalysisUpdateManyMutationInput, Prisma.LighthouseAnalysisUncheckedUpdateManyWithoutUserInput>;
};
export type LighthouseAnalysisScalarWhereInput = {
    AND?: Prisma.LighthouseAnalysisScalarWhereInput | Prisma.LighthouseAnalysisScalarWhereInput[];
    OR?: Prisma.LighthouseAnalysisScalarWhereInput[];
    NOT?: Prisma.LighthouseAnalysisScalarWhereInput | Prisma.LighthouseAnalysisScalarWhereInput[];
    id?: Prisma.StringFilter<"LighthouseAnalysis"> | string;
    userId?: Prisma.StringFilter<"LighthouseAnalysis"> | string;
    url?: Prisma.StringFilter<"LighthouseAnalysis"> | string;
    device?: Prisma.EnumLighthouseDeviceFilter<"LighthouseAnalysis"> | $Enums.LighthouseDevice;
    status?: Prisma.EnumLighthouseAnalysisStatusFilter<"LighthouseAnalysis"> | $Enums.LighthouseAnalysisStatus;
    progress?: Prisma.IntFilter<"LighthouseAnalysis"> | number;
    performanceScore?: Prisma.IntNullableFilter<"LighthouseAnalysis"> | number | null;
    accessibilityScore?: Prisma.IntNullableFilter<"LighthouseAnalysis"> | number | null;
    bestPracticesScore?: Prisma.IntNullableFilter<"LighthouseAnalysis"> | number | null;
    seoScore?: Prisma.IntNullableFilter<"LighthouseAnalysis"> | number | null;
    metrics?: Prisma.JsonNullableFilter<"LighthouseAnalysis">;
    audits?: Prisma.JsonNullableFilter<"LighthouseAnalysis">;
    aiRecommendations?: Prisma.JsonNullableFilter<"LighthouseAnalysis">;
    errorMessage?: Prisma.StringNullableFilter<"LighthouseAnalysis"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"LighthouseAnalysis"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"LighthouseAnalysis"> | Date | string;
    completedAt?: Prisma.DateTimeNullableFilter<"LighthouseAnalysis"> | Date | string | null;
};
export type LighthouseAnalysisCreateManyUserInput = {
    id?: string;
    url: string;
    device: $Enums.LighthouseDevice;
    status?: $Enums.LighthouseAnalysisStatus;
    progress?: number;
    performanceScore?: number | null;
    accessibilityScore?: number | null;
    bestPracticesScore?: number | null;
    seoScore?: number | null;
    metrics?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    audits?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    aiRecommendations?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    errorMessage?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    completedAt?: Date | string | null;
};
export type LighthouseAnalysisUpdateWithoutUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    url?: Prisma.StringFieldUpdateOperationsInput | string;
    device?: Prisma.EnumLighthouseDeviceFieldUpdateOperationsInput | $Enums.LighthouseDevice;
    status?: Prisma.EnumLighthouseAnalysisStatusFieldUpdateOperationsInput | $Enums.LighthouseAnalysisStatus;
    progress?: Prisma.IntFieldUpdateOperationsInput | number;
    performanceScore?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    accessibilityScore?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    bestPracticesScore?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    seoScore?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    metrics?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    audits?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    aiRecommendations?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    errorMessage?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type LighthouseAnalysisUncheckedUpdateWithoutUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    url?: Prisma.StringFieldUpdateOperationsInput | string;
    device?: Prisma.EnumLighthouseDeviceFieldUpdateOperationsInput | $Enums.LighthouseDevice;
    status?: Prisma.EnumLighthouseAnalysisStatusFieldUpdateOperationsInput | $Enums.LighthouseAnalysisStatus;
    progress?: Prisma.IntFieldUpdateOperationsInput | number;
    performanceScore?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    accessibilityScore?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    bestPracticesScore?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    seoScore?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    metrics?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    audits?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    aiRecommendations?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    errorMessage?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type LighthouseAnalysisUncheckedUpdateManyWithoutUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    url?: Prisma.StringFieldUpdateOperationsInput | string;
    device?: Prisma.EnumLighthouseDeviceFieldUpdateOperationsInput | $Enums.LighthouseDevice;
    status?: Prisma.EnumLighthouseAnalysisStatusFieldUpdateOperationsInput | $Enums.LighthouseAnalysisStatus;
    progress?: Prisma.IntFieldUpdateOperationsInput | number;
    performanceScore?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    accessibilityScore?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    bestPracticesScore?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    seoScore?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    metrics?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    audits?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    aiRecommendations?: Prisma.NullableJsonNullValueInput | runtime.InputJsonValue;
    errorMessage?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type LighthouseAnalysisSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    userId?: boolean;
    url?: boolean;
    device?: boolean;
    status?: boolean;
    progress?: boolean;
    performanceScore?: boolean;
    accessibilityScore?: boolean;
    bestPracticesScore?: boolean;
    seoScore?: boolean;
    metrics?: boolean;
    audits?: boolean;
    aiRecommendations?: boolean;
    errorMessage?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    completedAt?: boolean;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["lighthouseAnalysis"]>;
export type LighthouseAnalysisSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    userId?: boolean;
    url?: boolean;
    device?: boolean;
    status?: boolean;
    progress?: boolean;
    performanceScore?: boolean;
    accessibilityScore?: boolean;
    bestPracticesScore?: boolean;
    seoScore?: boolean;
    metrics?: boolean;
    audits?: boolean;
    aiRecommendations?: boolean;
    errorMessage?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    completedAt?: boolean;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["lighthouseAnalysis"]>;
export type LighthouseAnalysisSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    userId?: boolean;
    url?: boolean;
    device?: boolean;
    status?: boolean;
    progress?: boolean;
    performanceScore?: boolean;
    accessibilityScore?: boolean;
    bestPracticesScore?: boolean;
    seoScore?: boolean;
    metrics?: boolean;
    audits?: boolean;
    aiRecommendations?: boolean;
    errorMessage?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    completedAt?: boolean;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["lighthouseAnalysis"]>;
export type LighthouseAnalysisSelectScalar = {
    id?: boolean;
    userId?: boolean;
    url?: boolean;
    device?: boolean;
    status?: boolean;
    progress?: boolean;
    performanceScore?: boolean;
    accessibilityScore?: boolean;
    bestPracticesScore?: boolean;
    seoScore?: boolean;
    metrics?: boolean;
    audits?: boolean;
    aiRecommendations?: boolean;
    errorMessage?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    completedAt?: boolean;
};
export type LighthouseAnalysisOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "userId" | "url" | "device" | "status" | "progress" | "performanceScore" | "accessibilityScore" | "bestPracticesScore" | "seoScore" | "metrics" | "audits" | "aiRecommendations" | "errorMessage" | "createdAt" | "updatedAt" | "completedAt", ExtArgs["result"]["lighthouseAnalysis"]>;
export type LighthouseAnalysisInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
};
export type LighthouseAnalysisIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
};
export type LighthouseAnalysisIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
};
export type $LighthouseAnalysisPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "LighthouseAnalysis";
    objects: {
        user: Prisma.$UserPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        userId: string;
        url: string;
        device: $Enums.LighthouseDevice;
        status: $Enums.LighthouseAnalysisStatus;
        progress: number;
        performanceScore: number | null;
        accessibilityScore: number | null;
        bestPracticesScore: number | null;
        seoScore: number | null;
        metrics: runtime.JsonValue | null;
        audits: runtime.JsonValue | null;
        aiRecommendations: runtime.JsonValue | null;
        errorMessage: string | null;
        createdAt: Date;
        updatedAt: Date;
        completedAt: Date | null;
    }, ExtArgs["result"]["lighthouseAnalysis"]>;
    composites: {};
};
export type LighthouseAnalysisGetPayload<S extends boolean | null | undefined | LighthouseAnalysisDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$LighthouseAnalysisPayload, S>;
export type LighthouseAnalysisCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<LighthouseAnalysisFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: LighthouseAnalysisCountAggregateInputType | true;
};
export interface LighthouseAnalysisDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['LighthouseAnalysis'];
        meta: {
            name: 'LighthouseAnalysis';
        };
    };
    findUnique<T extends LighthouseAnalysisFindUniqueArgs>(args: Prisma.SelectSubset<T, LighthouseAnalysisFindUniqueArgs<ExtArgs>>): Prisma.Prisma__LighthouseAnalysisClient<runtime.Types.Result.GetResult<Prisma.$LighthouseAnalysisPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends LighthouseAnalysisFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, LighthouseAnalysisFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__LighthouseAnalysisClient<runtime.Types.Result.GetResult<Prisma.$LighthouseAnalysisPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends LighthouseAnalysisFindFirstArgs>(args?: Prisma.SelectSubset<T, LighthouseAnalysisFindFirstArgs<ExtArgs>>): Prisma.Prisma__LighthouseAnalysisClient<runtime.Types.Result.GetResult<Prisma.$LighthouseAnalysisPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends LighthouseAnalysisFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, LighthouseAnalysisFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__LighthouseAnalysisClient<runtime.Types.Result.GetResult<Prisma.$LighthouseAnalysisPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends LighthouseAnalysisFindManyArgs>(args?: Prisma.SelectSubset<T, LighthouseAnalysisFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$LighthouseAnalysisPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends LighthouseAnalysisCreateArgs>(args: Prisma.SelectSubset<T, LighthouseAnalysisCreateArgs<ExtArgs>>): Prisma.Prisma__LighthouseAnalysisClient<runtime.Types.Result.GetResult<Prisma.$LighthouseAnalysisPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends LighthouseAnalysisCreateManyArgs>(args?: Prisma.SelectSubset<T, LighthouseAnalysisCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends LighthouseAnalysisCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, LighthouseAnalysisCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$LighthouseAnalysisPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends LighthouseAnalysisDeleteArgs>(args: Prisma.SelectSubset<T, LighthouseAnalysisDeleteArgs<ExtArgs>>): Prisma.Prisma__LighthouseAnalysisClient<runtime.Types.Result.GetResult<Prisma.$LighthouseAnalysisPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends LighthouseAnalysisUpdateArgs>(args: Prisma.SelectSubset<T, LighthouseAnalysisUpdateArgs<ExtArgs>>): Prisma.Prisma__LighthouseAnalysisClient<runtime.Types.Result.GetResult<Prisma.$LighthouseAnalysisPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends LighthouseAnalysisDeleteManyArgs>(args?: Prisma.SelectSubset<T, LighthouseAnalysisDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends LighthouseAnalysisUpdateManyArgs>(args: Prisma.SelectSubset<T, LighthouseAnalysisUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends LighthouseAnalysisUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, LighthouseAnalysisUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$LighthouseAnalysisPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends LighthouseAnalysisUpsertArgs>(args: Prisma.SelectSubset<T, LighthouseAnalysisUpsertArgs<ExtArgs>>): Prisma.Prisma__LighthouseAnalysisClient<runtime.Types.Result.GetResult<Prisma.$LighthouseAnalysisPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends LighthouseAnalysisCountArgs>(args?: Prisma.Subset<T, LighthouseAnalysisCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], LighthouseAnalysisCountAggregateOutputType> : number>;
    aggregate<T extends LighthouseAnalysisAggregateArgs>(args: Prisma.Subset<T, LighthouseAnalysisAggregateArgs>): Prisma.PrismaPromise<GetLighthouseAnalysisAggregateType<T>>;
    groupBy<T extends LighthouseAnalysisGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: LighthouseAnalysisGroupByArgs['orderBy'];
    } : {
        orderBy?: LighthouseAnalysisGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, LighthouseAnalysisGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetLighthouseAnalysisGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: LighthouseAnalysisFieldRefs;
}
export interface Prisma__LighthouseAnalysisClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    user<T extends Prisma.UserDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.UserDefaultArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface LighthouseAnalysisFieldRefs {
    readonly id: Prisma.FieldRef<"LighthouseAnalysis", 'String'>;
    readonly userId: Prisma.FieldRef<"LighthouseAnalysis", 'String'>;
    readonly url: Prisma.FieldRef<"LighthouseAnalysis", 'String'>;
    readonly device: Prisma.FieldRef<"LighthouseAnalysis", 'LighthouseDevice'>;
    readonly status: Prisma.FieldRef<"LighthouseAnalysis", 'LighthouseAnalysisStatus'>;
    readonly progress: Prisma.FieldRef<"LighthouseAnalysis", 'Int'>;
    readonly performanceScore: Prisma.FieldRef<"LighthouseAnalysis", 'Int'>;
    readonly accessibilityScore: Prisma.FieldRef<"LighthouseAnalysis", 'Int'>;
    readonly bestPracticesScore: Prisma.FieldRef<"LighthouseAnalysis", 'Int'>;
    readonly seoScore: Prisma.FieldRef<"LighthouseAnalysis", 'Int'>;
    readonly metrics: Prisma.FieldRef<"LighthouseAnalysis", 'Json'>;
    readonly audits: Prisma.FieldRef<"LighthouseAnalysis", 'Json'>;
    readonly aiRecommendations: Prisma.FieldRef<"LighthouseAnalysis", 'Json'>;
    readonly errorMessage: Prisma.FieldRef<"LighthouseAnalysis", 'String'>;
    readonly createdAt: Prisma.FieldRef<"LighthouseAnalysis", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"LighthouseAnalysis", 'DateTime'>;
    readonly completedAt: Prisma.FieldRef<"LighthouseAnalysis", 'DateTime'>;
}
export type LighthouseAnalysisFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LighthouseAnalysisSelect<ExtArgs> | null;
    omit?: Prisma.LighthouseAnalysisOmit<ExtArgs> | null;
    include?: Prisma.LighthouseAnalysisInclude<ExtArgs> | null;
    where: Prisma.LighthouseAnalysisWhereUniqueInput;
};
export type LighthouseAnalysisFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LighthouseAnalysisSelect<ExtArgs> | null;
    omit?: Prisma.LighthouseAnalysisOmit<ExtArgs> | null;
    include?: Prisma.LighthouseAnalysisInclude<ExtArgs> | null;
    where: Prisma.LighthouseAnalysisWhereUniqueInput;
};
export type LighthouseAnalysisFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type LighthouseAnalysisFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type LighthouseAnalysisFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type LighthouseAnalysisCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LighthouseAnalysisSelect<ExtArgs> | null;
    omit?: Prisma.LighthouseAnalysisOmit<ExtArgs> | null;
    include?: Prisma.LighthouseAnalysisInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.LighthouseAnalysisCreateInput, Prisma.LighthouseAnalysisUncheckedCreateInput>;
};
export type LighthouseAnalysisCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.LighthouseAnalysisCreateManyInput | Prisma.LighthouseAnalysisCreateManyInput[];
    skipDuplicates?: boolean;
};
export type LighthouseAnalysisCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LighthouseAnalysisSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.LighthouseAnalysisOmit<ExtArgs> | null;
    data: Prisma.LighthouseAnalysisCreateManyInput | Prisma.LighthouseAnalysisCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.LighthouseAnalysisIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type LighthouseAnalysisUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LighthouseAnalysisSelect<ExtArgs> | null;
    omit?: Prisma.LighthouseAnalysisOmit<ExtArgs> | null;
    include?: Prisma.LighthouseAnalysisInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.LighthouseAnalysisUpdateInput, Prisma.LighthouseAnalysisUncheckedUpdateInput>;
    where: Prisma.LighthouseAnalysisWhereUniqueInput;
};
export type LighthouseAnalysisUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.LighthouseAnalysisUpdateManyMutationInput, Prisma.LighthouseAnalysisUncheckedUpdateManyInput>;
    where?: Prisma.LighthouseAnalysisWhereInput;
    limit?: number;
};
export type LighthouseAnalysisUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LighthouseAnalysisSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.LighthouseAnalysisOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.LighthouseAnalysisUpdateManyMutationInput, Prisma.LighthouseAnalysisUncheckedUpdateManyInput>;
    where?: Prisma.LighthouseAnalysisWhereInput;
    limit?: number;
    include?: Prisma.LighthouseAnalysisIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type LighthouseAnalysisUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LighthouseAnalysisSelect<ExtArgs> | null;
    omit?: Prisma.LighthouseAnalysisOmit<ExtArgs> | null;
    include?: Prisma.LighthouseAnalysisInclude<ExtArgs> | null;
    where: Prisma.LighthouseAnalysisWhereUniqueInput;
    create: Prisma.XOR<Prisma.LighthouseAnalysisCreateInput, Prisma.LighthouseAnalysisUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.LighthouseAnalysisUpdateInput, Prisma.LighthouseAnalysisUncheckedUpdateInput>;
};
export type LighthouseAnalysisDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LighthouseAnalysisSelect<ExtArgs> | null;
    omit?: Prisma.LighthouseAnalysisOmit<ExtArgs> | null;
    include?: Prisma.LighthouseAnalysisInclude<ExtArgs> | null;
    where: Prisma.LighthouseAnalysisWhereUniqueInput;
};
export type LighthouseAnalysisDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.LighthouseAnalysisWhereInput;
    limit?: number;
};
export type LighthouseAnalysisDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LighthouseAnalysisSelect<ExtArgs> | null;
    omit?: Prisma.LighthouseAnalysisOmit<ExtArgs> | null;
    include?: Prisma.LighthouseAnalysisInclude<ExtArgs> | null;
};
