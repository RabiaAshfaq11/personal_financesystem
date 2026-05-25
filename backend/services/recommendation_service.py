"""Recommendation service — LLM tips with mock fallback."""

import json
import os
from abc import ABC, abstractmethod

from fixtures import (
    EXPENSES_BY_CATEGORY,
    GOALS,
    MONTHLY_INCOME,
    MONTHLY_SAVINGS,
)


class LLMClient(ABC):
    @abstractmethod
    def complete(self, system: str, user: str) -> str:
        pass


class OpenAILLMClient(LLMClient):
    def __init__(self, api_key: str, model: str = "gpt-4o-mini"):
        self._api_key = api_key
        self._model = model

    def complete(self, system: str, user: str) -> str:
        try:
            from openai import OpenAI

            client = OpenAI(api_key=self._api_key)
            response = client.chat.completions.create(
                model=self._model,
                messages=[
                    {"role": "system", "content": system},
                    {"role": "user", "content": user},
                ],
                max_tokens=400,
            )
            return response.choices[0].message.content or ""
        except Exception as exc:
            raise RuntimeError(f"LLM API error: {exc}") from exc


class MockLLMClient(LLMClient):
    def complete(self, system: str, user: str) -> str:
        return json.dumps(
            {
                "tips": [
                    "You spend about 40% of discretionary budget on dining — meal prepping could cut this by 15%.",
                    "Your emergency fund is at 61% of target — automate $200/month to reach your goal by December.",
                    "Housing takes 41% of expenses; if possible, review utilities and subscriptions for quick wins.",
                ]
            }
        )


def _build_prompt() -> tuple[str, str]:
    categories = ", ".join(f"{k}: ${v:.2f}" for k, v in EXPENSES_BY_CATEGORY.items())
    goals = ", ".join(f"{g['name']} ({g['current']}/{g['target']})" for g in GOALS)
    system = (
        "You are a personal finance advisor. Give exactly 3 concise, actionable tips. "
        "Respond ONLY with valid JSON: {\"tips\": [\"tip1\", \"tip2\", \"tip3\"]}"
    )
    user = (
        f"Monthly income: ${MONTHLY_INCOME:.2f}. "
        f"Expenses by category: {categories}. "
        f"Current savings this month: ${MONTHLY_SAVINGS:.2f}. "
        f"Goals: {goals}."
    )
    return system, user


def _parse_tips(raw: str) -> list[str]:
    raw = raw.strip()
    if raw.startswith("```"):
        raw = raw.split("```")[1]
        if raw.startswith("json"):
            raw = raw[4:]
    try:
        data = json.loads(raw)
        if isinstance(data, dict) and "tips" in data:
            return [str(t) for t in data["tips"][:3]]
        if isinstance(data, list):
            return [str(t) for t in data[:3]]
    except json.JSONDecodeError:
        pass
    lines = [ln.strip("-•* \t") for ln in raw.split("\n") if ln.strip()]
    return lines[:3] if lines else [raw]


class RecommendationService:
    def __init__(self, llm_client: LLMClient | None = None):
        api_key = os.getenv("OPENAI_API_KEY", "").strip()
        if llm_client is not None:
            self._client = llm_client
        elif api_key:
            self._client = OpenAILLMClient(api_key)
        else:
            self._client = MockLLMClient()

    def get_tips(self) -> list[str]:
        system, user = _build_prompt()
        raw = self._client.complete(system, user)
        return _parse_tips(raw)
