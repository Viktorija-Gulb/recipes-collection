import { useState } from 'react';
import type { Recipe, RecipeFilters, SortOption } from '../../types';
import { recipeCategories } from '../../utils/constants';
import { RecipeCard } from '../RecipeCard/RecipeCard';
import { ArrowUpRight, Bookmark, Plus, Search, SlidersHorizontal, X } from 'lucide-react';
import './RecipeCollection.css';

interface Props {
  filteredRecipes: Recipe[];
  filters: RecipeFilters;
  onFiltersChange: (updates: Partial<RecipeFilters>) => void;
  onToggleFavorite: (recipeId: string) => void;
  onAddRecipe: () => void;
  onRecipeSelect: (recipeId: string) => void;
  isAdmin: boolean;
}

export const RecipesCollection = ({
  filteredRecipes,
  filters,
  onFiltersChange,
  onToggleFavorite,
  onAddRecipe,
  onRecipeSelect,
  isAdmin,
}: Props) => {
  const { query, activeCategory, favoritesOnly, sortBy } = filters;
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const hasActiveFilters = Boolean(query) || activeCategory !== 'All recipes' || favoritesOnly;

  const clearFilters = () => {
    onFiltersChange({
      query: '',
      activeCategory: 'All recipes',
      favoritesOnly: false,
    });
  };

  const handleEmptyStateAction = () => {
    if (hasActiveFilters) {
      clearFilters();
      return;
    }

    onAddRecipe();
  };

  return (
    <section className="collection-section" id="recipe-collection">
      <div className="section-heading">
        <div>
          <p className="eyebrow">RECEPTŲ KNYGA</p>
          <h2>{favoritesOnly ? 'Jūsų mėgstamiausi' : 'Čia laukia gardūs atradimai.'}</h2>
          <p className="section-description">
            {favoritesOnly
              ? 'Visi jūsų mėgstamiausi receptai vienoje vietoje.'
              : 'Vis gausėjanti išbandytų, brangių ir būsimų mėgstamiausių receptų kolekcija.'}
          </p>
        </div>
        <div className="collection-count">
          <span>{filteredRecipes.length.toString().padStart(2, '0')}</span>
          <small>
            RECEPTAI
            <br />
            IŠ VISO
          </small>
        </div>
      </div>

      <div className="collection-tools">
        <div className="search-box">
          <Search size={18} />
          <input
            value={query}
            onChange={event => onFiltersChange({ query: event.target.value })}
            placeholder="Ieškoti recepto ar ingrediento…"
            aria-label="Ieškoti receptų"
          />
          {query && (
            <button
              className="clear-search"
              type="button"
              onClick={() => onFiltersChange({ query: '' })}
              aria-label="Išvalyti paiešką"
            >
              <X size={16} />
            </button>
          )}
        </div>
        <button
          className={`filter-toggle ${mobileFiltersOpen ? 'is-open' : ''}`}
          type="button"
          aria-expanded={mobileFiltersOpen}
          aria-controls="recipe-category-list"
          onClick={() => setMobileFiltersOpen(isOpen => !isOpen)}
        >
          <SlidersHorizontal size={16} /> Filtrai
        </button>
        <label className="sort-control">
          <span>Rikiuoti</span>
          <select
            value={sortBy}
            onChange={event => onFiltersChange({ sortBy: event.target.value as SortOption })}
            aria-label="Rikiuoti receptus"
          >
            <option value="newest">Naujausi</option>
            <option value="quickest">Greičiausi</option>
            <option value="alphabetical">Pagal abėcėlę</option>
          </select>
        </label>
      </div>

      <div
        className={`category-list ${mobileFiltersOpen ? 'show-mobile' : ''}`}
        id="recipe-category-list"
        aria-label="Filtruoti pagal kategoriją"
        role="group"
      >
        {recipeCategories.map(({ value, label }) => (
          <button
            key={value}
            className={`category-button ${activeCategory === value ? 'selected' : ''}`}
            type="button"
            aria-pressed={activeCategory === value}
            onClick={() => {
              onFiltersChange({ activeCategory: value });
              setMobileFiltersOpen(false);
            }}
          >
            {label}
          </button>
        ))}
      </div>

      {filteredRecipes.length > 0 ? (
        <div className="recipe-grid">
          {filteredRecipes.map(recipe => (
            <RecipeCard
              key={recipe.id}
              recipe={recipe}
              onOpen={item => onRecipeSelect(item.id)}
              onToggleFavorite={onToggleFavorite}
              isAdmin={isAdmin}
            />
          ))}
          {isAdmin && (
            <button className="add-card" type="button" onClick={onAddRecipe}>
              <span className="add-card-icon">
                <Plus size={24} />
              </span>
              <span className="add-card-title">
                Dar vienas gardus
                <br />
                <em>atradimas.</em>
              </span>
              <span className="add-card-bottom">
                PRIDĖKITE SAVO RECEPTĄ <ArrowUpRight size={16} />
              </span>
            </button>
          )}
        </div>
      ) : (
        <div className="empty-state">
          <span className="empty-icon">
            <Bookmark size={23} />
          </span>
          <h3>Kol kas čia dar nieko nėra.</h3>
          <p>Pabandykite kitą paiešką arba pridėkite receptą į savo kolekciją.</p>
          <button className="button button-primary" type="button" onClick={handleEmptyStateAction}>
            {hasActiveFilters ? 'Išvalyti filtrus' : 'Pridėti pirmą receptą'}
          </button>
        </div>
      )}
    </section>
  );
};
