"""Composite pattern — unified account tree with recursive balances."""

from abc import ABC, abstractmethod


class AccountComponent(ABC):
    @abstractmethod
    def get_balance(self) -> float:
        pass

    @abstractmethod
    def get_name(self) -> str:
        pass


class LeafAccount(AccountComponent):
    def __init__(self, name: str, balance: float):
        self._name = name
        self._balance = balance

    def get_balance(self) -> float:
        return self._balance

    def get_name(self) -> str:
        return self._name


class CompositeAccount(AccountComponent):
    def __init__(self, name: str):
        self._name = name
        self._children: list[AccountComponent] = []

    def add(self, component: AccountComponent) -> None:
        self._children.append(component)

    def remove(self, component: AccountComponent) -> None:
        self._children.remove(component)

    def get_balance(self) -> float:
        return sum(child.get_balance() for child in self._children)

    def get_name(self) -> str:
        return self._name


def build_sample_account_tree() -> CompositeAccount:
    """Sample tree used by reports to demonstrate Composite pattern."""
    root = CompositeAccount("All Accounts")
    banking = CompositeAccount("Banking")
    banking.add(LeafAccount("Checking", 4200.00))
    banking.add(LeafAccount("Savings", 9200.00))
    investments = CompositeAccount("Investments")
    investments.add(LeafAccount("Brokerage", 12500.00))
    investments.add(LeafAccount("401k", 45000.00))
    root.add(banking)
    root.add(investments)
    return root
