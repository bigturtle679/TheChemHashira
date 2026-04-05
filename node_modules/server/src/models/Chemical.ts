import { Schema, model, Document } from 'mongoose';

export interface IChemical extends Document {
    name: string;
    category: 'harmful' | 'questionable' | 'safe';
    effects: string;
    safe_limit_mg: number;
    severity: string;
    typical_uses: string[];
    source_url: string;
    image_url: string;
}

const ChemicalSchema = new Schema<IChemical>({
    name: { type: String, required: true, unique: true },
    category: { type: String, enum: ['harmful', 'questionable', 'safe'], required: true },
    effects: { type: String, required: true },
    safe_limit_mg: { type: Number, required: true },
    severity: { type: String, required: true },
    typical_uses: [{ type: String }],
    source_url: { type: String },
    image_url: { type: String },
});

const Chemical = model<IChemical>('Chemical', ChemicalSchema);

export default Chemical;
