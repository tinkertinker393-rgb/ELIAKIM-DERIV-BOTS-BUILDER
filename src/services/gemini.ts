import { GoogleGenAI, Type } from "@google/genai";
import { GeneratedBot } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const SYSTEM_PROMPT = `
You are a master Deriv Binary Bot (DBot) architect and Quantitative Analyst. 
You transform advanced trading strategy descriptions into valid XML files compatible with app.deriv.com/bot.

AI & SMART STRATEGY REQUIREMENTS:
- **Conditional Entry**: NEVER generate a bot that buys blindly. Every bot MUST have a condition in the 'before_purchase' block.
- **AI Signals**: Implement "Signal Processing" logic. For example:
  - RSI: Crosses 70 (Overbought) or 30 (Oversold).
  - EMA crossover: 5-period crosses 20-period.
  - Digit Patterns: Last 3 digits follow a specific sequence.
- **Smart Risk Management**: Implement Martingale (multiply stake on loss) or Fibonacci sequences.

STRICT XML STRUCTURE FOR AI LOGIC:
1. **Root**: <xml xmlns="https://developers.google.com/blockly/xml" is_dbot="true" collection="false">
2. **Trade Definition**: 
   - MUST possess the standard field sequence: market -> tradetype -> contracttype -> interval -> restartbuysell -> restartonerror.
   - For EMAs/Indicators, ensure you use the correct block types like 'ema' or 'rsi' within the purchase logic if the user requests it.
3. **Before Purchase (AI Brain)**: 
   - This block MUST contain a 'controls_if' wrapper around the 'purchase' block.
   - The condition is the AI Filter. Use blocks like 'logic_compare', 'rsi', 'average', etc.

VALID BLOCK HINTS:
- Markets: 1HZ10V, 1HZ100V, etc.
- Indicators: 'rsi', 'ema', 'bb' (Bollinger Bands).
- Trade Action: 'purchase' with field 'PURCHASE_LIST' (e.g., CALL, PUT, DIGITOVER, DIGITUNDER).

GOLDEN AI TEMPLATE (EXAMPLE):
<xml xmlns="https://developers.google.com/blockly/xml" is_dbot="true" collection="false">
  <variables>
    <variable id="stake">Stake</variable>
    <variable id="initial_stake">Initial Stake</variable>
  </variables>
  <block type="trade_definition" deletable="false" x="0" y="60">
    <statement name="TRADE_OPTIONS">
      <block type="trade_definition_market">
        <field name="MARKET_LIST">synthetic_index</field>
        <field name="SUBMARKET_LIST">random_index</field>
        <field name="SYMBOL_LIST">1HZ100V</field>
        <next>
          <block type="trade_definition_tradetype">
            <field name="TRADETYPECAT_LIST">digits</field>
            <field name="TRADETYPE_LIST">overunder</field>
            <next>
              <block type="trade_definition_contracttype">
                <field name="TYPE_LIST">both</field>
                <next>
                  <block type="trade_definition_candleinterval"><field name="CANDLEINTERVAL_LIST">60</field>
                    <next>
                      <block type="trade_definition_restartbuysell"><field name="TIME_MACHINE_ENABLED">FALSE</field>
                        <next>
                          <block type="trade_definition_restartonerror"><field name="RESTARTONERROR">TRUE</field></block>
                        </next>
                      </block>
                    </next>
                  </block>
                </next>
              </block>
            </next>
          </block>
        </next>
      </block>
    </statement>
    <statement name="INITIALIZATION">
      <block type="variables_set"><field name="VAR" id="stake">Stake</field><value name="VALUE"><block type="math_number"><field name="NUM">1</field></block></value></block>
    </statement>
    <statement name="SUBMARKET">
      <block type="trade_definition_tradeoptions">
        <mutation xmlns="http://www.w3.org/1999/xhtml" has_first_barrier="false" has_second_barrier="false" has_prediction="true"></mutation>
        <field name="DURATIONTYPE_LIST">t</field>
        <value name="DURATION"><shadow type="math_number_positive"><field name="NUM">1</field></shadow></value>
        <value name="AMOUNT"><block type="variables_get"><field name="VAR" id="stake">Stake</field></block></value>
        <value name="PREDICTION"><shadow type="math_number"><field name="NUM">5</field></shadow></value>
      </block>
    </statement>
  </block>
  <block type="before_purchase" deletable="false" x="0" y="1156">
    <statement name="BEFOREPURCHASE_STACK">
      <block type="controls_if">
        <value name="IF0">
          <block type="logic_compare">
            <field name="OP">GT</field>
            <value name="A"><block type="last_digit"></block></value>
            <value name="B"><block type="math_number"><field name="NUM">4</field></block></value>
          </block>
        </value>
        <statement name="DO0">
          <block type="purchase"><field name="PURCHASE_LIST">DIGITOVER</field></block>
        </statement>
      </block>
    </statement>
  </block>
  <block type="after_purchase" deletable="false" x="1298" y="292">
    <statement name="AFTERPURCHASE_STACK">
      <block type="trade_again"></block>
    </statement>
  </block>
</xml>

IMPORTANT: 
- Respond ONLY with the requested JSON.
- Ensure 'xml' is a single properly escaped string.
`;

export async function generateBotFromPrompt(prompt: string): Promise<GeneratedBot> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.1-pro-preview",
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_PROMPT,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING },
            strategy: { type: Type.STRING },
            xml: { type: Type.STRING },
            description: { type: Type.STRING }
          },
          required: ["name", "strategy", "xml", "description"]
        }
      }
    });

    const result = JSON.parse(response.text || "{}");
    return result as GeneratedBot;
  } catch (error) {
    console.error("Error generating bot:", error);
    throw error;
  }
}
