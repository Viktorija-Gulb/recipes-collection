import { useState } from 'react';
import { Footer } from './features/Footer/Footer';
import { Header } from './features/Header/Header';
import { HeroSection } from './features/HeroSection/HeroSection';
import { RecipeForm } from './features/RecipeForm/RecipeForm';
import { RecipeDetail } from './features/RecipeDetail/RecipeDetail';
import { RecipesCollection } from './features/RecipesCollection/RecipesCollection';
import type { Recipe, RecipeFilters, RecipeInput } from './types';
import useFilteredRecipes from './features/Hooks/useFilteredRecipes';
import {
  useDeleteRecipe,
  useGetRecipes,
  useSaveRecipe,
  useToggleFavorite,
} from './features/Hooks/useRecipeActions';
import './App.css';

import { isAdmin } from './utils/isAdmin';
import { supabase } from './config/supabase';
import { useAuth } from './features/Auth/useAuth';

function App() {
  const [filters, setFilters] = useState<RecipeFilters>({
    query: '',
    activeCategory: 'All recipes',
    favoritesOnly: false,
    sortBy: 'newest',
  });
  const [formOpen, setFormOpen] = useState(false);
  const [editingRecipe, setEditingRecipe] = useState<Recipe | null>(null);
  const [selectedRecipeId, setSelectedRecipeId] = useState<string | null>(null);

  const { user, loading } = useAuth();
  const admin = isAdmin(user);
  const { recipes } = useGetRecipes(admin, !loading);

  const resetRecipeView = () => {
    setSelectedRecipeId(null);
    setFilters(current => ({
      ...current,
      activeCategory: 'All recipes',
      favoritesOnly: false,
      query: '',
    }));
  };

  const selectFavorites = (favoritesOnly: boolean) => {
    setFilters(current => ({ ...current, favoritesOnly }));
    setSelectedRecipeId(null);
  };

  const updateFilters = (updates: Partial<RecipeFilters>) => {
    setFilters(current => ({ ...current, ...updates }));
  };

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();

    if (error) {
      console.error('Logout failed:', error);
    }
  };

  const selectedRecipe = recipes.find(recipe => recipe.id === selectedRecipeId) || null;

  const { mutate: saveRecipeMutation } = useSaveRecipe();
  const deleteRecipeMutation = useDeleteRecipe();

  const favoriteMutation = useToggleFavorite();

  const toggleFavorite = (recipeId: string) => {
    const recipe = recipes.find(item => item.id === recipeId);
    if (!recipe) return;

    favoriteMutation.mutate({
      recipeId,
      favorite: !recipe.favorite,
    });
  };

  const saveRecipe = async (formData: RecipeInput) => {
    if (!admin) {
      throw new Error('Only an admin can add or edit recipes.');
    }

    saveRecipeMutation({ recipe: formData, recipeId: editingRecipe?.id });
    setFormOpen(false);
    setEditingRecipe(null);
  };
  const filteredRecipes = useFilteredRecipes(recipes, filters);

  const openAddForm = () => {
    if (!admin) return;

    setSelectedRecipeId(null);
    setEditingRecipe(null);
    setFormOpen(true);
  };

  const openEditForm = () => {
    if (!admin || !selectedRecipe) return;
    setEditingRecipe(selectedRecipe);
    setSelectedRecipeId(null);
    setFormOpen(true);
  };

  const deleteSelectedRecipe = async () => {
    if (!admin || !selectedRecipe) return;

    try {
      await deleteRecipeMutation.mutateAsync(selectedRecipe.id);
      setSelectedRecipeId(null);
    } catch (error) {
      console.error('Failed to delete recipe:', error);
      window.alert('Nepavyko ištrinti recepto. Bandykite dar kartą.');
    }
  };

  return (
    <div className="app-shell">
      <Header
        openAddForm={openAddForm}
        onReset={resetRecipeView}
        onSelectFavorites={selectFavorites}
        favoritesOnly={filters.favoritesOnly}
        authLoading={loading}
        isAdmin={admin}
        onLogout={handleLogout}
      />
      <main>
        <HeroSection />
        <RecipesCollection
          filteredRecipes={filteredRecipes}
          filters={filters}
          onFiltersChange={updateFilters}
          onToggleFavorite={toggleFavorite}
          onAddRecipe={openAddForm}
          onRecipeSelect={setSelectedRecipeId}
          isAdmin={admin}
        />

        <section className="quote-section">
          <span className="quote-mark">“</span>
          <p>
            Dalydamiesi receptais,
            <br />
            <em>dalijamės prisiminimais.</em>
          </p>
          <span className="quote-credit">SU MEILE IŠ MŪSŲ VIRTUVĖS</span>
        </section>
      </main>
      <Footer />

      {formOpen && (
        <RecipeForm
          initialRecipe={editingRecipe}
          onSave={saveRecipe}
          onClose={() => {
            setFormOpen(false);
            setEditingRecipe(null);
          }}
        />
      )}

      {selectedRecipe && (
        <RecipeDetail
          recipe={selectedRecipe}
          onClose={() => setSelectedRecipeId(null)}
          onEdit={openEditForm}
          onToggleFavorite={toggleFavorite}
          onDelete={deleteSelectedRecipe}
          isAdmin={admin}
        />
      )}
    </div>
  );
}

export default App;
