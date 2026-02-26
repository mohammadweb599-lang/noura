import { GoogleGenAI, Type } from "@google/genai";
import { Difficulty, Question, Exam, ExamResult, AnalysisResult } from '../types';

// The API key MUST be obtained exclusively from the environment variable `process.env.API_KEY`.
// This variable is pre-configured in the execution environment.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const questionSchema = {
  type: Type.OBJECT,
  properties: {
    question: {
      type: Type.STRING,
      description: "متن کامل سوال",
    },
    options: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "آرایه‌ای شامل دقیقا ۴ گزینه برای سوال",
    },
    correctAnswerIndex: {
      type: Type.INTEGER,
      description: "ایندکس (از ۰ تا ۳) گزینه صحیح در آرایه گزینه‌ها",
    },
    explanation: {
        type: Type.STRING,
        description: "توضیح مختصر و مفید برای پاسخ صحیح",
    }
  },
  required: ["question", "options", "correctAnswerIndex", "explanation"],
};

interface GenerationParams {
    difficulty: Difficulty;
    questionCount: number;
    sourceText?: string;
    topicDescription?: string;
}

export const generateQuestions = async (params: GenerationParams): Promise<Question[]> => {
  const { difficulty, questionCount, sourceText, topicDescription } = params;
  if (!sourceText && !topicDescription) {
    throw new Error("Either sourceText or topicDescription must be provided.");
  }

  let prompt = '';
  if (sourceText) {
    prompt = `
      شما یک طراح سوال خبره هستی. وظیفه شما طراحی ${questionCount} سوال چهارگزینه‌ای در سطح دشواری "${difficulty}" به زبان فارسی، **فقط و فقط** بر اساس متن زیر است.
      **اکیدا تاکید می‌شود که از هیچ‌گونه دانش خارجی و خارج از این متن استفاده نکنی.** تمام سوالات باید مستقیما از مفاهیم موجود در متن منبع استخراج شوند.
      خروجی باید یک آرایه JSON معتبر باشد و هر آبجکت در آرایه باید دقیقا مطابق با اسکیمای ارائه شده باشد.
      هر سوال باید شامل متن سوال، آرایه‌ای با ۴ گزینه، ایندکس پاسخ صحیح و یک توضیح کوتاه باشد.
      ---
      متن منبع:
      ${sourceText}
      ---
    `;
  } else if (topicDescription) {
    prompt = `
      به عنوان یک طراح سوال کنکور خبره، ${questionCount} سوال چهارگزینه‌ای در سطح دشواری "${difficulty}" به زبان فارسی درباره مبحث زیر طراحی کن: "${topicDescription}".
      **مهم: سوالات باید کاملا در چارچوب کتاب‌های درسی دبیرستان ایران و مبحث خواسته شده باشند و از اطلاعات عمومی یا دانشگاهی استفاده نشود.**
      خروجی باید یک آرایه JSON معتبر باشد و هر آبجکت در آرایه باید دقیقا مطابق با اسکیمای ارائه شده باشد.
      سوالات باید مفهومی و استاندارد باشند.
      هر سوال باید شامل متن سوال، آرایه‌ای با ۴ گزینه، ایندکس پاسخ صحیح و یک توضیح کوتاه باشد.
    `;
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: questionSchema
        },
        temperature: 0.7,
      },
    });
    
    const jsonText = response.text.trim();
    const generatedQuestions = JSON.parse(jsonText);
    
    if (!Array.isArray(generatedQuestions) || generatedQuestions.length === 0) {
        throw new Error("API did not return a valid array of questions.");
    }
    
    // API might not return the exact number, so we warn and slice.
    if (generatedQuestions.length !== questionCount) {
        console.warn(`API returned ${generatedQuestions.length} questions, but ${questionCount} were requested.`)
    }

    return generatedQuestions.slice(0, questionCount);

  } catch (error) {
    console.error("Error generating questions with Gemini:", error);
    throw new Error("متاسفانه در تولید سوالات خطایی رخ داد. لطفا دوباره تلاش کنید.");
  }
};

const analysisSchema = {
    type: Type.OBJECT,
    properties: {
        strengths: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "لیستی از مباحثی که کاربر در آن‌ها عملکرد خوبی داشته است.",
        },
        weaknesses: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "لیستی از مباحثی که کاربر در آن‌ها نیاز به بهبود دارد.",
        },
        topicPerformance: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    topic: { type: Type.STRING, description: "نام مبحث کلیدی شناسایی شده از متن" },
                    correct: { type: Type.INTEGER, description: "تعداد پاسخ‌های صحیح در این مبحث" },
                    total: { type: Type.INTEGER, description: "تعداد کل سوالات مربوط به این مبحث" },
                },
                required: ["topic", "correct", "total"]
            },
            description: "تحلیل عملکرد کاربر به تفکیک مباحث کلیدی.",
        },
        recommendations: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "حداقل ۳ توصیه عملی و مشخص برای بهبود عملکرد کاربر.",
        }
    },
    required: ["strengths", "weaknesses", "topicPerformance", "recommendations"]
};


export const analyzeExam = async (exam: Exam, result: ExamResult): Promise<AnalysisResult> => {
    try {
        const userPerformance = exam.questions.map((q, i) => ({
            question: q.question,
            userAnswerIndex: result.userAnswers[i],
            correctAnswerIndex: q.correctAnswerIndex,
            isCorrect: result.userAnswers[i] === q.correctAnswerIndex
        }));

        const prompt = `
            شما یک مشاور تحصیلی خبره و متخصص کنکور ایران هستی. وظیفه شما تحلیل عملکرد یک دانش‌آموز در یک آزمون است.
            با توجه به متن منبع، سوالات آزمون و عملکرد دانش‌آموز، یک تحلیل کامل ارائه بده.

            ۱. مباحث کلیدی متن را شناسایی کن.
            ۲. هر سوال را به یکی از این مباحث اصلی مرتبط کن.
            ۳. عملکرد دانش‌آموز را در هر مبحث ارزیابی کن (تعداد درست و غلط).
            ۴. نقاط قوت و ضعف اصلی او را لیست کن.
            ۵. توصیه‌های عملی برای بهبود ارائه بده.

            خروجی باید یک آبجکت JSON معتبر و مطابق با اسکیمای زیر باشد.

            ---
            متن منبع (اگر خالی بود، یعنی سوالات بر اساس یک مبحث کلی بوده‌اند):
            ${exam.sourceText}
            ---
            عملکرد دانش‌آموز (آرایه‌ای از آبجکت‌ها):
            ${JSON.stringify(userPerformance, null, 2)}
            ---
        `;

        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
              responseMimeType: "application/json",
              responseSchema: analysisSchema,
              temperature: 0.5,
            },
        });

        const jsonText = response.text.trim();
        const analysisData = JSON.parse(jsonText);

        const topicPerformanceWithPercentage = analysisData.topicPerformance.map(tp => ({
            ...tp,
            percentage: tp.total > 0 ? (tp.correct / tp.total) * 100 : 0
        }));

        // Mock rank prediction based on score
        const baseRank = Math.round(50000 - (result.score * 495));
        const nationalRank = baseRank < 200 ? 200 + Math.floor(Math.random() * 300) : baseRank;
        const predictedRank = {
            national: nationalRank,
            region1: Math.round(nationalRank * (0.35 + Math.random() * 0.1)), // Rank in region 1 is typically better
            region2: Math.round(nationalRank * (0.85 + Math.random() * 0.1)),
            region3: Math.round(nationalRank * (1.05 + Math.random() * 0.1)), // Rank in region 3 is typically a bit higher
        };

        return {
            ...analysisData,
            topicPerformance: topicPerformanceWithPercentage,
            predictedRank: predictedRank,
        };

    } catch (error) {
        console.error("Error analyzing exam with Gemini:", error);
        throw new Error("متاسفانه در تحلیل هوشمند آزمون خطایی رخ داد. لطفا از متن‌های طولانی‌تر و با مباحث مشخص‌تر استفاده کنید.");
    }
};